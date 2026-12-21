"use client";

import { BASE_URL } from "@/src/api/endpoint";
import { playerPath } from "@/src/lib/players";
import axios from "axios";
import { BarChart3, ChevronRight, Eye, Heart, MessageCircle, Radio, Search, Share2, Shield, Smartphone, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Cell, Pie, PieChart } from "recharts";

type Player = {
  id: string;
  fullName: string;
  // `slug` + `sport` together address the player's own page,
  // /fanpedia/cricket/player/virat-kohli. Optional because a row synced before the slug
  // backfill has none — those fall back to the in-page preview only.
  slug?: string;
  sport?: string;
  imageUrl?: string;
  currentTeamName?: string;
  role?: string;
  battingStyle?: string;
  totalPoints?: number;
  followersCount?: number;
  rank?: number;
};

type Team = {
  id: string;
  name: string;
  shortName?: string;
  logoUrl?: string;
  lifetimePoints?: number;

};

type Post = {
  id: string;
  author?: {
    id?: string;
    username?: string;
    fullName?: string;
    profilePhoto?: string;
    teamName?: string;
    isVerifiedPlayer?: boolean;
  };
  caption?: string;
  mediaUrl?: string;
  mediaType?: string;
  likeCount?: number;
  commentCount?: number;
  shareCount?: number;
  viewCount?: number;
  createdAt?: string;
};

type CareerStat = {
  matchType: string;
  seasonId?: string;
  batting?: {
    matches?: number;
    runsScored?: number;
    strikeRate?: number;
    ballsFaced?: number;
    hundreds?: number;
    fifties?: number;
  };
};

function tokenHeaders() {
  if (typeof window === "undefined") return {};
  const token = localStorage.getItem("token");
  if (!token) return {};
  return { Authorization: `Bearer ${token}` };
}

function compact(n?: number) {
  if (!n && n !== 0) return "-";
  return new Intl.NumberFormat("en-IN").format(n);
}

function apiBase() {
  const raw = (BASE_URL || "").trim();
  if (!raw) return "/api/v1/";
  const withSlash = raw.endsWith("/") ? raw : `${raw}/`;
  if (withSlash.includes("/api/v1/")) return withSlash;
  return `${withSlash}api/v1/`;
}

function apiUrl(path: string) {
  const cleanPath = path.startsWith("/") ? path.slice(1) : path;
  return `${apiBase()}${cleanPath}`;
}

function isUuid(value?: string) {
  if (!value) return false;
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

function unwrap<T = unknown>(payload: unknown): T | undefined {
  if (!payload || typeof payload !== "object") return undefined;
  const root = payload as { data?: unknown };
  if (root.data && typeof root.data === "object") {
    const inner = root.data as { data?: unknown };
    return (inner.data ?? root.data) as T;
  }
  return payload as T;
}

function timeAgo(value?: string) {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  const diff = Math.max(0, Date.now() - d.getTime());
  const min = Math.floor(diff / 60000);
  if (min < 1) return "just now";
  if (min < 60) return `${min}m ago`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr}h ago`;
  const day = Math.floor(hr / 24);
  return `${day}d ago`;
}

function postPreviewText(post: Post) {
  const caption = (post.caption || "").trim();
  if (caption) return caption;
  const media = (post.mediaType || "").toUpperCase();
  const author = post.author?.fullName || post.author?.username || "User";
  if (media) return `${author} shared a ${media.toLowerCase()} post`;
  return `${author} shared a post`;
}

function Skel({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded bg-white/10 ${className}`} />;
}

/**
 * The sidebar lists — Top Players, Top Tribes, Trending — cached for the tab's
 * lifetime.
 *
 * Moving between players changes the URL, and Next treats each `[slug]` as its
 * own route segment, so the whole screen remounts and every piece of state
 * resets. Without this the three sidebar requests fire again on every player
 * click and the lists blink back to skeletons, even though nothing in them
 * changed.
 *
 * Module scope, so it survives the remount. Only ever written from inside an
 * effect, which means it stays null during server rendering and can never leak
 * one visitor's data into another's response.
 */
type OverviewCache = {
  topPlayers: Player[];
  topTeams: Team[];
  trendingPosts: Post[];
  at: number;
};

let overviewCache: OverviewCache | null = null;

/** Long enough to cover a browsing session, short enough that ranks stay honest. */
const OVERVIEW_TTL_MS = 5 * 60 * 1000;

function freshOverview(): OverviewCache | null {
  if (!overviewCache) return null;
  if (Date.now() - overviewCache.at > OVERVIEW_TTL_MS) return null;
  return overviewCache;
}

function PlayerSearchBox({
  placeholder,
  onSelect,
}: {
  placeholder: string;
  onSelect: (player: Player) => void;
}) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  // Results are kept next to the query they belong to, so what is shown and
  // whether we are still waiting can both be read off this one value.
  const [fetched, setFetched] = useState<{ query: string; players: Player[] } | null>(null);

  const q = query.trim();
  const searchable = q.length >= 2;
  const results = fetched && fetched.query === q ? fetched.players : [];
  const loading = searchable && (!fetched || fetched.query !== q);

  useEffect(() => {
    if (!searchable) return;
    const handle = setTimeout(async () => {
      const headers = tokenHeaders();
      // publishedOnly: every result here is a link to /fanpedia/{sport}/player/{slug},
      // and an unpublished player's page 404s. Better not to offer the row.
      const res = await axios
        .get(apiUrl(`players/search?query=${encodeURIComponent(q)}&limit=5&publishedOnly=true`), { headers })
        .catch(() => null);
      const data = unwrap<Player[]>(res) || [];
      setFetched({ query: q, players: Array.isArray(data) ? data.slice(0, 5) : [] });
    }, 300);
    return () => clearTimeout(handle);
  }, [q, searchable]);

  return (
    <div className="relative">
      <div className="flex items-center gap-2 rounded-lg border border-white/15 bg-black/30 px-3 py-2 text-xs text-white/85 focus-within:border-white/35">
        <Search className="h-3.5 w-3.5 text-white/60" />
        <input
          type="text"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          placeholder={placeholder}
          className="flex-1 bg-transparent text-xs text-white placeholder-white/50 outline-none"
        />
      </div>
      {open && query.trim().length >= 2 ? (
        <div className="absolute right-0 top-full z-30 mt-2 w-72 max-w-[80vw] overflow-hidden rounded-lg border border-white/15 bg-[#0B0E15]/95 shadow-xl backdrop-blur-md">
          {loading ? (
            <div className="space-y-2 p-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={`s-skel-${i}`} className="flex items-center gap-2 rounded-md bg-white/5 p-2">
                  <Skel className="h-8 w-8 rounded-full" />
                  <div className="flex-1">
                    <Skel className="h-3 w-32" />
                    <Skel className="mt-1.5 h-2.5 w-20" />
                  </div>
                </div>
              ))}
            </div>
          ) : results.length === 0 ? (
            <div className="px-3 py-4 text-center text-[11px] text-white/55">No players found</div>
          ) : (
            <ul className="max-h-80 overflow-y-auto py-1">
              {results.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                      onSelect(p);
                      setOpen(false);
                      setQuery("");
                    }}
                    className="flex w-full items-center gap-2.5 px-2.5 py-2 text-left transition hover:bg-white/8"
                  >
                    <div className="h-8 w-8 shrink-0 overflow-hidden rounded-full bg-white/10">
                      {p.imageUrl ? (
                        <Image src={p.imageUrl} alt={p.fullName} width={32} height={32} className="h-full w-full object-cover" loading="lazy" decoding="async" />
                      ) : null}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-medium text-white">{p.fullName}</p>
                      <p className="truncate text-[10px] text-white/55">{p.currentTeamName || "—"}</p>
                    </div>
                    {p.role ? (
                      <span className="shrink-0 rounded bg-white/10 px-1.5 py-0.5 text-[9px] text-white/70">{p.role.replaceAll("_", " ")}</span>
                    ) : null}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}
    </div>
  );
}

/**
 * The Fan Pedia screen. One component, two URLs:
 *
 *   /fanpedia                      no props — defaults to the #1 ranked player
 *   /fanpedia/cricket/player/ishan-kishan   the player page passes that player in
 *
 * The player page fetches the player on the server and hands it over as
 * `initialPlayer` / `initialCareerStats`, so the name, team and stats are in
 * the HTML a crawler receives instead of appearing after a client fetch. The
 * layout is identical either way — the URL is the only difference.
 */
export default function FanPediaView({
  initialPlayer,
  initialCareerStats,
}: {
  initialPlayer?: Player;
  initialCareerStats?: CareerStat[];
} = {}) {
  // Read during render rather than in an effect, so a remounted screen paints
  // the sidebar already filled instead of showing skeletons for a frame.
  //
  // Safe against hydration mismatch: the cache is null on the server AND on the
  // first client render (the module has only just loaded), so that render still
  // matches the server HTML. It is only populated for later client-side
  // navigations, which are plain renders with no hydration involved.
  const cachedOverview = freshOverview();

  const [topPlayers, setTopPlayers] = useState<Player[]>(cachedOverview?.topPlayers ?? []);
  const [topTeams, setTopTeams] = useState<Team[]>(cachedOverview?.topTeams ?? []);
  const [trendingPosts, setTrendingPosts] = useState<Post[]>(cachedOverview?.trendingPosts ?? []);
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(
    // On /fanpedia the default player normally comes from the overview fetch.
    // When that fetch is skipped because the cache is warm, take it from there.
    initialPlayer ?? cachedOverview?.topPlayers?.[0] ?? null,
  );
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [careerStats, setCareerStats] = useState<CareerStat[]>(initialCareerStats ?? []);
  const [loadingOverview, setLoadingOverview] = useState(!cachedOverview);
  const [loadingPlayerStats, setLoadingPlayerStats] = useState(false);
  const [hoveredRunLabel, setHoveredRunLabel] = useState<string | null>(null);
  const [topSearchOpen, setTopSearchOpen] = useState(false);
  const [topSearchClipped, setTopSearchClipped] = useState(true);
  const router = useRouter();

  // The server already delivered this player's profile and stats. Refetching
  // them on mount would flip the panel back to skeletons over content that is
  // already correct, so the first pass of the player effect is skipped.
  const serverHydratedPlayerId = useRef(
    initialPlayer && initialCareerStats ? initialPlayer.id : null,
  );

  // Held in a ref so the mount-only overview effect can read it without
  // taking `initialPlayer` as a dependency — the page passes a fresh object
  // on every render, which would re-run the effect endlessly.
  const urlChosePlayer = useRef(Boolean(initialPlayer));

  // The player panel must not wait on the overview fetch. On a player URL the
  // player arrives from the server, so gating the panel on `loadingOverview`
  // would render skeletons into the HTML a crawler reads — the exact problem
  // these URLs exist to fix. The sidebar lists still use `loadingOverview`,
  // because they genuinely are waiting on that request.
  const playerLoading = !selectedPlayer;
  const playerStatsLoading =
    playerLoading || (loadingPlayerStats && careerStats.length === 0);

  const handleSearchSelect = (p: Player) => {
    // Picking a player changes the URL, so the panel you are looking at can be
    // shared and indexed. Same screen, new address. Players synced before the
    // slug backfill have none, and fall back to the old in-place swap.
    if (p.slug) {
      router.push(playerPath(p.sport, p.slug));
      return;
    }
    setSelectedPost(null);
    setSelectedPlayer((prev) => ({ ...(prev ?? {}), ...p } as Player));
  };

  const toggleTopSearch = () => {
    if (topSearchOpen) {
      setTopSearchClipped(true);
      setTopSearchOpen(false);
    } else {
      setTopSearchOpen(true);
    }
  };

  useEffect(() => {
    // Sidebar already on screen from the cache — clicking through players must
    // not re-request lists that have not changed.
    if (freshOverview()) return;

    const load = async () => {
      const headers = tokenHeaders();
      setLoadingOverview(true);
      // publishedOnly for the same reason as the search box — the ranked list
      // links straight through to player pages.
      const playersPromise = axios.get(apiUrl("players/leaderboard?page=1&limit=5&sortBy=totalPoints&publishedOnly=true"), { headers }).catch(() => null);
      const teamsPromise = axios.get(apiUrl("stats/teams/leaderboard?page=1&limit=3")).catch(() => null);
      const postsPromise = axios.get(apiUrl("posts/public/feed?feedType=TRENDING&page=1&limit=2&hasMentions=true")).catch(() => null);
      const [playersRes, teamsRes, postsRes] = await Promise.all([playersPromise, teamsPromise, postsPromise]);

      let rankedPlayers: Player[] = [];
      const playersData = unwrap<Player[]>(playersRes) || [];
      if (Array.isArray(playersData) && playersData.length) {
        rankedPlayers = [...playersData].sort((a, b) => {
          const aPoints = Number(a?.totalPoints ?? 0);
          const bPoints = Number(b?.totalPoints ?? 0);
          if (bPoints !== aPoints) return bPoints - aPoints;
          return Number(a?.rank ?? Number.MAX_SAFE_INTEGER) - Number(b?.rank ?? Number.MAX_SAFE_INTEGER);
        });
        setTopPlayers(rankedPlayers);
        // Only pick a default when the URL did not name one. On
        // /fanpedia/cricket/player/ishan-kishan the player is already chosen.
        if (!urlChosePlayer.current) setSelectedPlayer(rankedPlayers[0]);
      }

      const teamsRoot = unwrap<{ teams?: Team[] }>(teamsRes);
      const teamsData = teamsRoot?.teams || [];
      if (Array.isArray(teamsData) && teamsData.length) setTopTeams(teamsData);

      const postsData = unwrap<Post[]>(postsRes) || [];
      if (Array.isArray(postsData) && postsData.length) setTrendingPosts(postsData);
      setLoadingOverview(false);

      // Only cache a real result. Caching a failed request would pin empty
      // lists on screen for the whole TTL and suppress the retry.
      if (rankedPlayers.length) {
        overviewCache = {
          topPlayers: rankedPlayers,
          topTeams: Array.isArray(teamsData) ? teamsData : [],
          trendingPosts: Array.isArray(postsData) ? postsData : [],
          at: Date.now(),
        };
      }
    };
    load();
  }, []);

  useEffect(() => {
    const loadPlayer = async () => {
      if (selectedPost) return;
      if (!selectedPlayer?.id || !isUuid(selectedPlayer.id)) return;

      // Already delivered by the server for this exact player — nothing to
      // fetch. Cleared afterwards so picking a different player still loads.
      if (serverHydratedPlayerId.current === selectedPlayer.id) {
        serverHydratedPlayerId.current = null;
        return;
      }

      setLoadingPlayerStats(true);
      const headers = tokenHeaders();
      const [profileRes, careerRes] = await Promise.all([
        axios.get(apiUrl(`players/${selectedPlayer.id}`), { headers }).catch(() => null),
        axios.get(apiUrl(`players/${selectedPlayer.id}/career-stats`), { headers }).catch(() => null),
      ]);

      const profileData = unwrap<Partial<Player>>(profileRes);
      const statsData = unwrap<CareerStat[]>(careerRes);
      if (profileData && typeof profileData === "object") {
        setSelectedPlayer((prev) => ({ ...(prev ?? {}), ...profileData } as Player));
        // setSelectedPlayer((prev) => ({ ...prev, ...profileData }));
      }
      if (Array.isArray(statsData)) setCareerStats(statsData);
      setLoadingPlayerStats(false);
    };
    loadPlayer();
  }, [selectedPlayer?.id, selectedPost]);

  const runsByFormat = useMemo(() => {
    const map: Record<string, number> = { ODI: 0, T20I: 0, TEST: 0, T20: 0 };
    for (const s of careerStats) {
      const key = (s.matchType || "").toUpperCase();
      if (key === "ODI") map.ODI += s.batting?.runsScored || 0;
      if (key === "T20I") map.T20I += s.batting?.runsScored || 0;
      if (key === "TEST") map.TEST += s.batting?.runsScored || 0;
      if (key === "T20") map.T20 += s.batting?.runsScored || 0;
    }
    return Object.entries(map).map(([label, value]) => ({ label, value }));
  }, [careerStats]);

  const runsAxis = useMemo(() => {
    const maxValue = Math.max(0, ...runsByFormat.map((r) => r.value));
    const step = 2000;
    const maxTick = Math.max(step, Math.ceil(maxValue / step) * step);
    const ticks = Array.from({ length: Math.floor(maxTick / step) + 1 }, (_, i) => i * step);
    return { maxTick, ticks };
  }, [runsByFormat]);

  const milestone = useMemo(() => {
    let hundreds = 0;
    let fifties = 0;
    for (const s of careerStats) {
      hundreds += s.batting?.hundreds || 0;
      fifties += s.batting?.fifties || 0;
    }
    const total = hundreds + fifties;
    return { total, hundreds, fifties };
  }, [careerStats]);

  const milestoneData = useMemo(
    () => [
      { name: "100s", value: milestone.hundreds, color: "#FFAE34" },
      { name: "50s", value: milestone.fifties, color: "#3FA0E1" },
    ],
    [milestone],
  );

  const summary = useMemo(() => {
    let totalRuns = 0;
    let totalHundreds = 0;
    let totalMatches = 0;
    let totalBalls = 0;
    for (const s of careerStats) {
      totalRuns += s.batting?.runsScored || 0;
      totalHundreds += s.batting?.hundreds || 0;
      totalMatches += s.batting?.matches || 0;
      totalBalls += s.batting?.ballsFaced || 0;
    }
    const strikeRate = totalBalls > 0 ? (totalRuns / totalBalls) * 100 : 0;
    return { totalRuns, totalHundreds, totalMatches, strikeRate };
  }, [careerStats]);

  return (
    <main className="relative min-h-screen pt-24 pb-8 text-white">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <Image
          src="/assets/images/fanpedia-page/fanpedia-bg.jpg"
          alt="Fan Pedia Stadium Background"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_15%,rgba(221,35,35,0.28),transparent_40%),radial-gradient(circle_at_90%_10%,rgba(40,90,255,0.14),transparent_35%)]" />
        <div className="absolute inset-0 bg-black/30" />
      </div>
      <div className="w-full px-4">
        <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#090B10]/65 p-3 md:p-5">

          <div className="relative grid gap-4 lg:grid-cols-[330px_1fr_280px]">
            <aside className="rounded-xl border border-white/10 bg-black/40 p-4 backdrop-blur-md">
              <div className="mb-5 rounded-md bg-white/5 px-3 py-1 text-[10px]">FAN PEDIA</div>
              <h1 className="text-5xl font-bold leading-[0.95]">
                Explore.
                <br />
                Analyze.
                <br />
                Celebrate
                <br />
                <span className="text-[#E6252A]">Fandom.</span>
              </h1>
              <p className="mt-4 text-xs text-white/65">Dive into player, team, league and tribe stats.</p>
              <div className="mt-5">
                <PlayerSearchBox
                  placeholder="Search for players, teams, leagues..."
                  onSelect={handleSearchSelect}
                />
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3 text-[10px] text-white/70">
                <div><BarChart3 className="mb-1 h-3.5 w-3.5" /> In-depth Stats</div>
                <div><Shield className="mb-1 h-3.5 w-3.5" /> Fan Driven Content</div>
                <div><Users className="mb-1 h-3.5 w-3.5" /> Tribe Rankings</div>
                <div><Radio className="mb-1 h-3.5 w-3.5" /> Live Updates</div>
              </div>
              <div className="relative mt-7 overflow-hidden rounded-[28px] border border-white/15 bg-[#06080D]/95 p-8 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.03)]">
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(140deg,rgba(255,255,255,0.12)_0%,rgba(255,255,255,0.05)_18%,rgba(8,10,16,0.94)_52%,rgba(3,4,8,1)_100%)]" />
                <div className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full bg-white/12 blur-3xl" />
                <div className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-black/70 blur-2xl" />
                <div className="relative">
                  <h4 className="text-[24px] font-semibold leading-tight text-white">All this and more in the Fanith App</h4>
                  <p className="mt-3 text-[14px] leading-relaxed text-white/60">Dive deeper. Engage more. Earn points. Be part of the ultimate fan experience.</p>
                </div>
                <div className="relative mt-6 flex items-end justify-between gap-5">
                  <div className="space-y-2">
                    <a href="https://play.google.com/store/apps/details?id=com.fanithapp" target="_blank" rel="noopener noreferrer">
                      <Image src="/assets/images/Google-Play-Features.png" alt="Get it on Google Play" width={180} height={53} className="h-auto w-45" loading="lazy" decoding="async" />
                    </a>
                    <a href="https://apps.apple.com/in/app/fanith/id6760101126" target="_blank" rel="noopener noreferrer">
                      <Image src="/assets/images/App-Store-Features.png" alt="Download on the App Store" width={180} height={53} className="h-auto w-45" loading="lazy" decoding="async" />
                    </a>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <div className="flex h-26 w-26 items-center justify-center rounded-md border border-white/35 bg-white p-1">
                      <Image
                        src="/assets/images/fanpedia-page/fanith-live-qr.png"
                        alt="Scan Fanith QR Code"
                        width={96}
                        height={96}
                        loading="lazy" decoding="async"
                        className="aspect-square h-full w-full object-contain"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </aside>

            <div className="space-y-4">
              <div className="rounded-xl border border-white/10 bg-black/45 p-3 backdrop-blur-lg">
                {selectedPost ? (
                  <div>
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 overflow-hidden rounded-full bg-white/10">
                        {selectedPost.author?.profilePhoto ? (
                          <Image src={selectedPost.author.profilePhoto} alt={selectedPost.author.fullName || selectedPost.author.username || "Author"} width={40} height={40} className="h-full w-full object-cover" loading="lazy" decoding="async" />
                        ) : (
                          <div className="h-full w-full bg-white/10" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-semibold">{selectedPost.author?.fullName || selectedPost.author?.username || "Unknown user"}</p>
                        <p className="text-[11px] text-white/60">{selectedPost.author?.teamName || selectedPost.author?.username || "-"} {selectedPost.createdAt ? `• ${timeAgo(selectedPost.createdAt)}` : ""}</p>
                      </div>
                    </div>
                    <div className="mt-3">
                      {selectedPost.mediaUrl ? (
                        selectedPost.mediaType?.toUpperCase() === "VIDEO" ? (
                          <video src={selectedPost.mediaUrl} controls className="h-77.5 w-full rounded-lg bg-black object-cover" />
                        ) : (
                          <Image src={selectedPost.mediaUrl} alt={selectedPost.caption || "Trending post media"} width={960} height={540} className="h-77.5 w-full rounded-lg object-cover" loading="lazy" decoding="async" />
                        )
                      ) : (
                        <div className="flex min-h-45 items-center rounded-lg bg-black/35 p-4">
                          <p className="text-sm text-white/90">{selectedPost.caption || "No caption available"}</p>
                        </div>
                      )}
                    </div>
                    {selectedPost.caption ? <p className="mt-3 line-clamp-3 text-sm text-white/85">{selectedPost.caption}</p> : null}
                    <div className="mt-3 grid grid-cols-4 gap-2 rounded-lg bg-black/50 p-3 text-center">
                      <div><p className="flex items-center justify-center gap-1 text-sm font-semibold"><Heart className="h-4 w-4" /> {compact(selectedPost.likeCount || 0)}</p><p className="text-[10px] text-white/50">LIKES</p></div>
                      <div><p className="flex items-center justify-center gap-1 text-sm font-semibold"><MessageCircle className="h-4 w-4" /> {compact(selectedPost.commentCount || 0)}</p><p className="text-[10px] text-white/50">COMMENTS</p></div>
                      <div><p className="flex items-center justify-center gap-1 text-sm font-semibold"><Share2 className="h-4 w-4" /> {compact(selectedPost.shareCount || 0)}</p><p className="text-[10px] text-white/50">SHARES</p></div>
                      <div><p className="flex items-center justify-center gap-1 text-sm font-semibold"><Eye className="h-4 w-4" /> {compact(selectedPost.viewCount || 0)}</p><p className="text-[10px] text-white/50">VIEWS</p></div>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex items-end gap-3">
                      {playerLoading ? (
                        <Skel className="h-14 w-14 rounded-md" />
                      ) : (
                        <Image src={selectedPlayer?.imageUrl || "/assets/images/fan-img1.png"} alt={selectedPlayer?.fullName || "Player"} width={80} height={80} className="h-20 w-20 rounded-md border border-[#E6252A] object-cover" loading="lazy" decoding="async" />
                      )}
                      <div className="flex-1">
                        {playerLoading ? (
                          <>
                            <Skel className="h-8 w-56" />
                            <Skel className="mt-2 h-4 w-44" />
                            <div className="mt-2 flex gap-2">
                              <Skel className="h-6 w-16" />
                              <Skel className="h-6 w-24" />
                            </div>
                          </>
                        ) : (
                          <>
                            <h2 className="text-3xl font-semibold leading-none">{selectedPlayer?.fullName || "-"}</h2>
                            <p className="mt-1 text-xs text-white/70">{selectedPlayer?.currentTeamName || "-"}</p>
                            <div className="mt-2 flex gap-2 text-[10px] text-white/65">
                              <span className="rounded bg-white/10 px-2 py-1">{(selectedPlayer?.role || "-").replaceAll("_", " ")}</span>
                              <span className="rounded bg-white/10 px-2 py-1">{(selectedPlayer?.battingStyle || "-").replaceAll("_", " ")}</span>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                    <div className="mt-3 grid grid-cols-4 gap-2 rounded-lg bg-black/50 p-3 text-center">
                      {playerStatsLoading ? (
                        Array.from({ length: 4 }).map((_, i) => (
                          <div key={`stat-skel-${i}`}>
                            <Skel className="mx-auto h-7 w-16" />
                            <Skel className="mx-auto mt-2 h-3 w-10" />
                          </div>
                        ))
                      ) : (
                        <>
                          <div><p className="text-2xl font-semibold">{compact(summary.totalRuns)}</p><p className="text-[10px] text-white/50">RUNS</p></div>
                          <div><p className="text-2xl font-semibold">{compact(summary.totalHundreds)}</p><p className="text-[10px] text-white/50">100s</p></div>
                          <div><p className="text-2xl font-semibold">{compact(summary.totalMatches)}</p><p className="text-[10px] text-white/50">MATCHES</p></div>
                          <div><p className="text-2xl font-semibold">{summary.strikeRate ? summary.strikeRate.toFixed(2) : "-"}</p><p className="text-[10px] text-white/50">STRIKE RATE</p></div>
                        </>
                      )}
                    </div>
                    <Link href="/download" className="mt-3 grid grid-cols-[20px_1fr_20px] items-center gap-3 rounded-2xl border border-white/15 bg-black/25 px-4 py-3 transition hover:bg-black/35">
                      <Smartphone className="h-5 w-5 text-white/90" />
                      <p className="text-base text-white/90">Add more stats in the application</p>
                      <ChevronRight className="h-6 w-6 justify-self-end text-white/90" />
                    </Link>
                  </>
                )}
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-black/45 p-3 backdrop-blur-lg">
                  <div className="mb-2 flex items-center justify-between"><h3 className="text-sm font-semibold">Runs Breakdown</h3></div>
                  <div className="rounded-md bg-black/40 p-3">
                    {playerStatsLoading ? (
                      <div className="flex h-52 items-end justify-around gap-3">
                        {["h-24", "h-14", "h-16", "h-28"].map((h, i) => (
                          <div key={`run-skel-${i}`} className="flex flex-col items-center gap-2">
                            <Skel className={`${h} w-7 rounded-sm`} />
                            <Skel className="h-3 w-8" />
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="relative grid h-56 grid-cols-[56px_1fr] gap-2">
                        <div className="relative h-44">
                          {runsAxis.ticks.map((tick) => (
                            <div
                              key={`ylabel-${tick}`}
                              className="absolute left-0 text-[10px] text-white/45"
                              style={{
                                top: `${((runsAxis.maxTick - tick) / runsAxis.maxTick) * 100}%`,
                                transform: "translateY(-50%)",
                              }}
                            >
                              {compact(tick)}
                            </div>
                          ))}
                        </div>
                        <div className="relative h-44">
                          {runsAxis.ticks.map((tick) => (
                            <div
                              key={`grid-${tick}`}
                              className="absolute left-0 right-0 border-t border-white/10"
                              style={{ top: `${((runsAxis.maxTick - tick) / runsAxis.maxTick) * 100}%` }}
                            />
                          ))}
                          <div className="absolute bottom-0 left-0 right-0 flex h-full items-end justify-around">
                            {runsByFormat.map((bar, i) => {
                              const valueHeight = Math.max(8, (bar.value / Math.max(1, runsAxis.maxTick)) * 100);
                              const isHovered = hoveredRunLabel === bar.label;
                              const dimOthers = hoveredRunLabel !== null && !isHovered;
                              return (
                                <div
                                  key={`${selectedPlayer?.id || "player"}-${bar.label}`}
                                  className="relative flex h-full w-12 flex-col items-center justify-end"
                                  onMouseEnter={() => setHoveredRunLabel(bar.label)}
                                  onMouseLeave={() => setHoveredRunLabel(null)}
                                >
                                  {isHovered ? (
                                    <div
                                      className="absolute z-20 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/15 bg-[#0D111A]/95 px-2 py-1 text-[10px] font-semibold text-white shadow-lg backdrop-blur"
                                      style={{
                                        left: "50%",
                                        bottom: `calc(${valueHeight}% + 8px)`,
                                      }}
                                    >
                                      {compact(bar.value)}
                                    </div>
                                  ) : null}
                                  <div
                                    className={`w-8 rounded-t-lg transition-[height,opacity,filter] duration-500 ease-out ${dimOthers ? "opacity-25" : "opacity-100"} ${isHovered ? "brightness-110" : ""}`}
                                    style={{
                                      height: `${valueHeight}%`,
                                      background: ["#F9A03F", "#5A9DED", "#2FD1AF", "#3B87DB"][i % 4],
                                    }}
                                  />
                                  <span className="mt-2 text-[10px] text-white/70">{bar.label}</span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="rounded-xl border border-white/10 bg-black/45 p-3 backdrop-blur-lg">
                  <h3 className="mb-2 text-sm font-semibold">Milestones</h3>
                  {playerStatsLoading ? (
                    <div className="mx-auto mt-3 flex h-28 w-56 items-center justify-center rounded-t-full border-x-8 border-t-8 border-white/10">
                      <Skel className="h-8 w-14" />
                    </div>
                  ) : (
                    <div className="mx-auto mt-2 w-full">
                      <div className="relative mx-auto h-44 w-72" onMouseDown={(e) => e.preventDefault()}>
                        <PieChart width={288} height={176} style={{ outline: "none" }}>
                          <Pie
                            data={[{ value: 1 }]}
                            dataKey="value"
                            startAngle={180}
                            endAngle={0}
                            cx="50%"
                            cy="100%"
                            innerRadius={96}
                            outerRadius={126}
                            stroke="none"
                            fill="rgba(255,255,255,0.08)"
                            isAnimationActive={false}
                            rootTabIndex={-1}
                          />
                          <Pie
                            data={milestoneData}
                            dataKey="value"
                            startAngle={180}
                            endAngle={0}
                            cx="50%"
                            cy="100%"
                            innerRadius={96}
                            outerRadius={126}
                            stroke="none"
                            cornerRadius={2}
                            isAnimationActive
                            animationDuration={500}
                            rootTabIndex={-1}
                          >
                            {milestoneData.map((entry) => (
                              <Cell key={entry.name} fill={entry.color} />
                            ))}
                          </Pie>
                        </PieChart>
                        <style jsx>{`
                          :global(.recharts-sector:focus),
                          :global(.recharts-sector:focus-visible),
                          :global(.recharts-wrapper:focus),
                          :global(.recharts-wrapper:focus-visible),
                          :global(svg:focus),
                          :global(svg:focus-visible) {
                            outline: none !important;
                          }
                        `}</style>
                        <div className="absolute inset-x-0 top-19.5 text-center">
                          <p className="text-3xl font-semibold">{milestone.total}</p>
                          <p className="text-[10px] text-white/60">TOTAL MILESTONES</p>
                        </div>
                      </div>
                      <div className="mt-1 flex flex-wrap items-center justify-center gap-x-6 gap-y-1 text-[11px] text-white/85">
                        <span className="inline-flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-[#FFAE34]" />100s <span className="text-[10px] text-white/55">({milestone.hundreds})</span></span>
                        <span className="inline-flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-[#3FA0E1]" />50s <span className="text-[10px] text-white/55">({milestone.fifties})</span></span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/45 p-4 text-sm backdrop-blur-lg">
                <div className="flex items-center gap-2"><Share2 className="h-4 w-4 text-[#E6252A]" /> Share the stats. Show your pride.</div>
                <span className="text-xs text-[#E6252A]">#PeakOfFandom</span>
              </div>
            </div>

            <aside className="space-y-4">
              <div className="rounded-xl border border-white/10 bg-black/45 p-3 backdrop-blur-lg">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold">Top Players (Fanith Points)</h3>
                  <button
                    type="button"
                    onClick={toggleTopSearch}
                    aria-label={topSearchOpen ? "Close search" : "Search players"}
                    aria-expanded={topSearchOpen}
                    className={`rounded-md p-1 transition hover:bg-white/10 ${topSearchOpen ? "bg-white/10 text-white" : "text-white/65 hover:text-white"}`}
                  >
                    <Search className="h-4 w-4" />
                  </button>
                </div>
                <div
                  onTransitionEnd={() => { if (topSearchOpen) setTopSearchClipped(false); }}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${topSearchOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className={topSearchClipped ? "overflow-hidden" : "overflow-visible"}>
                    <div className={`pb-3 transition-opacity duration-200 ${topSearchOpen ? "opacity-100" : "opacity-0"}`}>
                      <PlayerSearchBox
                        placeholder="Search players..."
                        onSelect={(p) => { handleSearchSelect(p); toggleTopSearch(); }}
                      />
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  {loadingOverview ? (
                    Array.from({ length: 5 }).map((_, i) => (
                      <div key={`p-skel-${i}`} className="rounded-lg bg-white/5 p-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Skel className="h-4 w-3" />
                            <Skel className="h-7 w-7 rounded-full" />
                            <div>
                              <Skel className="h-3 w-24" />
                              <Skel className="mt-1 h-3 w-16" />
                            </div>
                          </div>
                          <Skel className="h-4 w-12" />
                        </div>
                      </div>
                    ))
                  ) : topPlayers.slice(0, 5).map((p, i) => {
                    const row = (
                      <>
                        <div className="flex items-center gap-2"><span className="w-4 text-xs text-white/60">{i + 1}</span><div className="h-7 w-7 overflow-hidden rounded-full bg-white/10">{p.imageUrl && <Image src={p.imageUrl} alt={p.fullName} width={28} height={28} className="h-full w-full object-cover" loading="lazy" decoding="async" />}</div><div><p className="text-xs">{p.fullName}</p><p className="text-[10px] text-white/55">{p.currentTeamName || "-"}</p></div></div>
                        <p className="text-xs font-semibold">{compact(p.totalPoints)}</p>
                      </>
                    );

                    // A real <a> per player, not an onClick that swaps state.
                    // This is the crawl path into the 25k player pages — a
                    // click handler is invisible to Google.
                    return p.slug ? (
                      <Link key={p.id} href={playerPath(p.sport, p.slug)} className="flex w-full items-center justify-between rounded-lg bg-white/5 p-2 text-left transition hover:bg-white/10">
                        {row}
                      </Link>
                    ) : (
                      <button key={p.id} className="flex w-full cursor-pointer items-center justify-between rounded-lg bg-white/5 p-2 text-left" onClick={() => { setSelectedPost(null); setSelectedPlayer((prev) => ({ ...(prev ?? {}), ...p } as Player)); }}>
                        {row}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-black/45 p-3 backdrop-blur-lg">
                <div className="mb-3 flex items-center justify-between"><h3 className="text-sm font-semibold">Top Tribes (This Season)</h3><span className="text-xs text-[#3E8BFF]">View All</span></div>
                <div className="space-y-2">
                  {loadingOverview ? (
                    Array.from({ length: 3 }).map((_, i) => (
                      <div key={`t-skel-${i}`} className="rounded-lg bg-white/5 p-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Skel className="h-4 w-3" />
                            <Skel className="h-7 w-7 rounded-full" />
                            <Skel className="h-3 w-24" />
                          </div>
                          <Skel className="h-4 w-14" />
                        </div>
                      </div>
                    ))
                  ) : topTeams.slice(0, 3).map((t, i) => (
                    <div key={t.id} className="flex cursor-pointer items-center justify-between rounded-lg bg-white/5 p-2">
                      <div className="flex items-center gap-2"><span className="w-4 text-xs text-white/60">{i + 1}</span><div className="h-7 w-7 overflow-hidden rounded-full bg-white/10">{t.logoUrl && <Image src={t.logoUrl} alt={t.name} width={28} height={28} className="h-full w-full object-cover" loading="lazy" decoding="async" />}</div><div><p className="text-xs">{t.name}</p></div></div>
                      <p className="text-xs font-semibold">{compact(t.lifetimePoints)} <span className="text-[10px] text-white/60">Pts</span></p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-black/45 p-3 backdrop-blur-lg">
                <h3 className="mb-3 text-sm font-semibold">Trending in Fan Pedia</h3>
                <div className="space-y-2">
                  {loadingOverview ? (
                    Array.from({ length: 2 }).map((_, i) => (
                      <div key={`post-skel-${i}`} className="rounded-lg bg-white/5 p-2">
                        <Skel className="h-3 w-40" />
                        <Skel className="mt-1 h-3 w-28" />
                        <Skel className="mt-2 h-3 w-20" />
                      </div>
                    ))
                  ) : trendingPosts.slice(0, 2).map((post) => (
                    <button key={post.id} type="button" onClick={() => setSelectedPost(post)} className="flex w-full cursor-pointer items-start justify-between gap-2 rounded-lg bg-white/5 p-2 text-left">
                      <div>
                        <p className="line-clamp-2 text-xs">{postPreviewText(post)}</p>
                        <p className="mt-1 text-[10px] text-white/50">{timeAgo(post.createdAt)} • {compact(post.viewCount)} views</p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-white/60" />
                    </button>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </section>
        <section className="mt-5 rounded-2xl border border-white/10 bg-[#06080D]/90 px-4 py-4 backdrop-blur-md md:px-6">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-3">
              <Smartphone className="mt-0.5 h-5 w-5 text-white/90" />
              <div>
                <h3 className="text-2xl font-semibold leading-none text-white">Want More? It&apos;s All in the Fanith App.</h3>
                <p className="mt-1 text-sm text-white/60">Unlock detailed stats, live chats, polls, trivia, leaderboards and earn Fanith Points!</p>
              </div>
            </div>
            <Link
              href="/download"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#ED232A] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#d41f25]"
            >
              Download the App
              <span aria-hidden>→</span>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
