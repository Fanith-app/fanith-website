
"use client";

import Banner from "@/src/components/common/Banner";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  CheckCircle,
  ExternalLink,
  Mail,
  Settings,
  ShieldCheck,
  Trash2,
  User,
} from "lucide-react";
import Link from "next/link";

const DeleteAccountPage = () => {
  const steps = [
    {
      number: 1,
      title: "Go to Profile",
      description:
        "Navigate to your profile page by clicking on your profile icon in the top navigation bar.",
      icon: User,
      color: "from-blue-500 to-blue-600",
    },
    {
      number: 2,
      title: "Go to Settings",
      description:
        "Once on your profile page, locate and click on the Settings option to access your account settings.",
      icon: Settings,
      color: "from-purple-500 to-purple-600",
    },
    {
      number: 3,
      title: "Find Delete Account Button",
      description:
        "Scroll to the bottom of the settings page where you will find the Delete Account option.",
      icon: Trash2,
      color: "from-orange-500 to-orange-600",
    },
    {
      number: 4,
      title: "Confirm Account Deletion",
      description:
        "Review the deletion warning carefully and confirm your request to permanently delete your account.",
      icon: CheckCircle,
      color: "from-red-500 to-red-600",
    },
  ];

  return (
    <main className="w-full">
      <Banner
        title="Delete Your Fanith Account"
        description="Learn how to permanently delete your Fanith account or submit an account deletion request through our website."
        backgroundImage="/assets/images/faq-banner.jpg"
        bottomcurve="lg:h-120 lg:[clip-path:ellipse(80%_90%_at_50%_0%)]"
      />

      <div className="max-w-5xl mx-auto px-4 py-16">
        {/* Warning Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 bg-red-50 border-2 border-red-300 rounded-lg p-6 flex items-start gap-4"
        >
          <AlertTriangle className="w-6 h-6 text-red-600 shrink-0 mt-1" />
          <div>
            <h3 className="text-lg font-semibold text-red-600 mb-2">
              Important Warning
            </h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              Deleting your account is permanent and cannot be undone. You may
              lose your FanDom points, community connections, saved content,
              and account history. Please consider carefully before proceeding.
            </p>
          </div>
        </motion.div>

        {/* Website Account Deletion Request */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16 bg-blue-50 border-2 border-blue-200 rounded-xl p-6 md:p-8"
        >
          <div className="flex items-start gap-4 mb-5">
            <div className="shrink-0 w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
              <Mail className="w-6 h-6 text-red-600" />
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Request Account Deletion
              </h2>
              <p className="text-gray-700 leading-relaxed">
                You can request the deletion of your Fanith account and
                associated personal data without logging into the Fanith app.
                If you no longer have access to the app or have uninstalled it,
                you can still submit a deletion request through our website.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg p-5 mb-6">
            <h3 className="font-semibold text-gray-900 mb-3">
              How to submit your request
            </h3>

            <ol className="list-decimal pl-5 space-y-3 text-gray-700">
              <li>
                Visit our{" "}
                <Link
                  href="/contact"
                  className="text-red-600 font-semibold underline"
                >
                  Contact Support page
                </Link>
                .
              </li>
              <li>
                Select or mention <strong>Account Deletion Request</strong> as
                the reason for contacting us.
              </li>
              <li>
                Provide the email address registered with your Fanith account
                so that we can identify your account.
              </li>
              <li>
                Clearly state that you want your Fanith account and associated
                personal data deleted.
              </li>
              <li>
                Submit the request. Our support team may contact you to verify
                account ownership before processing it.
              </li>
            </ol>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white transition-all duration-300 shadow-lg hover:scale-105 font-semibold rounded-lg"
          >
            Submit Account Deletion Request
            <ExternalLink className="w-4 h-4" />
          </Link>

          <p className="text-sm text-gray-600 mt-4">
            You do not need to log in to the Fanith app to submit a deletion
            request through this website.
          </p>
        </motion.section>

        {/* In-App Deletion Steps */}
        <section className="mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
            Delete Your Account Through the App
          </h2>
          <p className="text-white mb-8">
            If you can access your Fanith account, you can also initiate
            deletion directly from the app by following these steps.
          </p>

          <div className="space-y-8">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative"
                >
                  {index < steps.length - 1 && (
                    <div className="absolute left-7 top-17 w-0.5 h-[calc(100%+2rem)] bg-gradient-to-b from-gray-300 to-gray-200 z-0" />
                  )}

                  <div className="relative bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-red-400 hover:shadow-lg transition-all duration-300 shadow-md">
                    <div className="flex items-start gap-6">
                      <div
                        className={`relative z-10 shrink-0 w-14 h-14 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg`}
                      >
                        <Icon className="w-7 h-7 text-white" />
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-sm font-semibold text-gray-500">
                            Step {step.number}
                          </span>
                          <div className="h-px flex-1 bg-gradient-to-r from-gray-300 to-transparent" />
                        </div>

                        <h3 className="text-xl font-bold text-gray-900 mb-2">
                          {step.title}
                        </h3>

                        <p className="text-gray-600 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Data Deletion Information */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16 bg-gray-50 border border-gray-200 rounded-xl p-6 md:p-8"
        >
          <div className="flex items-center gap-3 mb-5">
            <ShieldCheck className="w-7 h-7 text-green-700" />
            <h2 className="text-2xl font-bold text-gray-900">
              What Happens to Your Data?
            </h2>
          </div>

          <div className="space-y-5 text-gray-700 leading-relaxed">
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">
                Data that will be deleted
              </h3>
              <p>
                Once your account deletion request is verified and processed,
                your Fanith account and associated personal data will be
                deleted. This may include your account profile information,
                account-related records, and personal data associated with your
                use of Fanith, subject to applicable legal requirements.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-1">
                Data that may be retained
              </h3>
              <p>
                Certain information may be retained where required by
                applicable laws or for legitimate security, fraud prevention,
                dispute resolution, or legal compliance purposes. Any retained
                data will be limited to what is necessary for those purposes
                and handled in accordance with our Privacy Policy.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-1">
                Deletion processing time
              </h3>
              <p>
                After verifying your identity and account ownership, our
                support team will process your deletion request within the
                timeframe specified in our account deletion policy. Any
                applicable retention requirements will be communicated where
                relevant.
              </p>
            </div>
          </div>
        </motion.section>

        {/* Additional Help */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center"
        >
          <div className="inline-block bg-white border-2 border-gray-200 rounded-lg p-8 shadow-md">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Need Help?
            </h3>

            <p className="text-gray-600 mb-6 max-w-md">
              If you have questions about account deletion or need assistance
              with your request, our support team is here to help.
            </p>

            <Link
              href="/contact"
              className="inline-block px-8 py-3 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:scale-105"
            >
              Contact Support
            </Link>
          </div>
        </motion.div>
      </div>
    </main>
  );
};

export default DeleteAccountPage;


















// "use client";

// import Banner from "@/src/components/common/Banner";
// import { motion } from 'framer-motion';
// import { AlertTriangle, CheckCircle, Settings, Trash2, User } from 'lucide-react';
// import Link from 'next/link';

// const DeleteAccountPage = () => {
//   const steps = [
//     {
//       number: 1,
//       title: "Go to Profile",
//       description: "Navigate to your profile page by clicking on your profile icon in the top navigation bar.",
//       icon: User,
//       color: "from-blue-500 to-blue-600"
//     },
//     {
//       number: 2,
//       title: "Go to Settings",
//       description: "Once on your profile page, locate and click on the Settings option to access your account settings.",
//       icon: Settings,
//       color: "from-purple-500 to-purple-600"
//     },
//     {
//       number: 3,
//       title: "Find Delete Account Button",
//       description: "Scroll to the bottom of the settings page where you'll find the delete icon button in red.",
//       icon: Trash2,
//       color: "from-orange-500 to-orange-600"
//     },
//     {
//       number: 4,
//       title: "Click on Confirm",
//       description: "Review the deletion warning carefully, then click the confirm button to permanently delete your account.",
//       icon: CheckCircle,
//       color: "from-red-500 to-red-600"
//     }
//   ];

//   return (
//     <main className="w-full">
//       <Banner
//         title="Delete Account Guide"
//         description="Follow these simple steps to permanently delete your Fanith account. Please note that this action cannot be undone."
//         backgroundImage="/assets/images/faq-banner.jpg"
//         bottomcurve="lg:h-120 lg:[clip-path:ellipse(80%_90%_at_50%_0%)]"
//       />

//       <div className="max-w-5xl mx-auto px-4 py-16">
//         Warning Banner
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="mb-12 bg-red-50 border-2 border-red-300 rounded-lg p-6 flex items-start gap-4"
//         >
//           <AlertTriangle className="w-6 h-6 text-red-600 shrink-0 mt-1" />
//           <div>
//             <h3 className="text-lg font-semibold text-red-600 mb-2">Important Warning</h3>
//             <p className="text-gray-700 text-sm leading-relaxed">
//               Deleting your account is permanent and cannot be undone. You will lose all your FanDom points,
//               community connections, saved content, and account history. Please consider carefully before proceeding.
//             </p>
//           </div>
//         </motion.div>

//         Steps
//         <div className="space-y-8">
//           {steps.map((step, index) => {
//             const Icon = step.icon;
//             return (
//               <motion.div
//                 key={step.number}
//                 initial={{ opacity: 0, x: -20 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 transition={{ delay: index * 0.1 }}
//                 className="relative"
//               >
//                 Connector Line
//                 {index < steps.length - 1 && (
//                   <div className="absolute left-7.5 top-17.5 w-0.5 h-[calc(100%+2rem)] bg-gradient-to-b from-gray-300 to-gray-200 z-0" />
//                 )}

//                 Step Card
//                 <div className="relative bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-red-400 hover:shadow-lg transition-all duration-300 shadow-md">
//                   <div className="flex items-start gap-6">
//                     Icon Circle
//                     <div className={`relative z-10 shrink-0 w-15 h-15 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg`}>
//                       <Icon className="w-7 h-7 text-white" />
//                     </div>

//                     Content
//                     <div className="flex-1">
//                       <div className="flex items-center gap-3 mb-2">
//                         <span className="text-sm font-semibold text-gray-500">Step {step.number}</span>
//                         <div className="h-px flex-1 bg-gradient-to-r from-gray-300 to-transparent" />
//                       </div>
//                       <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
//                       <p className="text-gray-600 leading-relaxed">{step.description}</p>
//                     </div>
//                   </div>
//                 </div>
//               </motion.div>
//             );
//           })}
//         </div>

//         Additional Help Section
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.5 }}
//           className="mt-16 text-center"
//         >
//           <div className="inline-block bg-gray-50 border-2 border-gray-200 rounded-lg p-8 shadow-md">
//             <h3 className="text-xl font-semibold text-gray-900 mb-3">Need Help?</h3>
//             <p className="text-gray-600 mb-6 max-w-md">
//               If you&apos;re facing any issues or have questions about deleting your account,
//               our support team is here to help.
//             </p>
//             <Link
//               href="/contact"
//               className="inline-block px-8 py-3 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-red-500/50 hover:scale-105"
//             >
//               Contact Support
//             </Link>
//           </div>
//         </motion.div>
//       </div>
//     </main>
//   );
// };

// export default DeleteAccountPage;
