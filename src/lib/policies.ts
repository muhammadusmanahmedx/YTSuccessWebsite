/**
 * In-app legal documents.
 * Text is copied verbatim from the official Success Studio
 * Terms & Conditions (Effective Date: November 11, 2026).
 * Do not paraphrase or add to it — edit only to mirror the official text.
 */

export type Block =
  | { p: string }
  | { ul: string[] }
  | { bold: string };

export type PolicySection = {
  heading: string;
  blocks: Block[];
};

export type PolicyDoc = {
  slug: string;
  title: string;
  /** Short line shown in the policy list. */
  summary: string;
  /** Lines shown above the sections (Terms only). */
  header?: string[];
  sections: PolicySection[];
};

export const POLICY_META = {
  business: 'Success Studio',
  legalName: 'YT Success Studio (Pvt) Ltd.',
  effectiveDate: 'November 11, 2026',
  website: 'https://ytsuccessstudio.com',
  supportEmail: 'contact.ytsuccessstudio@gmail.com',
  country: 'Pakistan',
 } as const;

const p = (text: string): Block => ({ p: text });
const ul = (items: string[]): Block => ({ ul: items });
const bold = (text: string): Block => ({ bold: text });

const S1: PolicySection = {
  heading: '1. Introduction',
  blocks: [
    p('Welcome to Success Studio.'),
    p('These Terms & Conditions govern your access to and use of the Success Studio mobile application, website, and services.'),
    p('Success Studio is an independently operated business that provides YouTube-related services, channel growth solutions, automation services, educational resources, and other digital services directly to its customers.'),
    p('By registering an account, accessing our application or website, or placing an order, you acknowledge that you have read, understood, and agreed to these Terms & Conditions.'),
    p('If you do not agree with these terms, please discontinue using our services.'),
  ],
};

const S2: PolicySection = {
  heading: '2. About Success Studio',
  blocks: [
    p('Success Studio is operated by YT Success Studio (Pvt) Ltd., an independent digital services company registered in Pakistan.'),
    p('We provide services directly to customers through our official mobile application and website.'),
    p('Success Studio is not affiliated with, endorsed by, sponsored by, or officially connected to YouTube or Google LLC.'),
    p('All YouTube-related trademarks, names, and logos belong to their respective owners.'),
  ],
};

const S3: PolicySection = {
  heading: '3. User Registration & Account Security',
  blocks: [
    p('To access certain features, users may be required to create an account.'),
    p('Users agree to:'),
    ul([
      'Provide accurate and complete registration information.',
      'Maintain the confidentiality of their login credentials.',
      'Keep their account information updated.',
      'Take responsibility for activities conducted through their accounts.',
      'Notify us if they suspect unauthorized access to their accounts.',
    ]),
    p('Users must not create accounts using false information, impersonate another person, or misuse the application.'),
    p('Success Studio reserves the right to restrict or suspend accounts involved in fraudulent, suspicious, or unauthorized activities.'),
  ],
};

const S4: PolicySection = {
  heading: '4. Services Provided',
  blocks: [
    p('Success Studio offers various digital services, which may include:'),
    ul([
      'YouTube Watch Time services.',
      'YouTube Subscriber-related services.',
      'YouTube channel growth solutions.',
      'Channel monetization assistance.',
      'YouTube automation services.',
      'Educational courses and training.',
      'Other digital products and services introduced through our platform.',
    ]),
    p('Available services, requirements, pricing, and delivery conditions may change from time to time.'),
    p('We reserve the right to modify, discontinue, or introduce services at our discretion.'),
    p('All services are subject to applicable laws and relevant platform policies.'),
  ],
};

const S5: PolicySection = {
  heading: '5. Order Placement & Processing',
  blocks: [
    p('Customers can place orders through the Success Studio application or other officially supported channels.'),
    p('When placing an order, customers are responsible for:'),
    ul([
      'Selecting the correct service.',
      'Providing accurate channel links and required information.',
      'Reviewing service descriptions and requirements.',
      'Ensuring that their submitted information is correct.',
      'Maintaining the required channel conditions during service delivery.',
    ]),
    p('An order will be processed after the required information and payment have been verified.'),
    p('Order processing times may vary depending on the service, workload, technical conditions, and other operational factors.'),
    p('Success Studio reserves the right to reject or cancel orders containing incorrect information, violating applicable policies, or presenting operational or security concerns.'),
  ],
};

const S6: PolicySection = {
  heading: '6. Service Delivery & Timelines',
  blocks: [
    p('Success Studio aims to process and complete orders within the estimated time communicated to customers.'),
    p('Delivery times are estimates and are not guaranteed deadlines.'),
    p('Actual completion times may vary because of:'),
    ul([
      'Service requirements.',
      'Channel conditions.',
      'Order volume and workload.',
      'Technical issues.',
      'Platform-related changes or restrictions.',
      'Other circumstances beyond our reasonable control.',
    ]),
    p('Customers acknowledge that order updates, analytics, and status changes may take additional time to appear in the application.'),
    p('A delay in updating order information does not necessarily mean that an order has stopped processing.'),
    p('Customers can track their orders through the available application features or contact our support team for assistance.'),
  ],
};

const S7: PolicySection = {
  heading: '7. Payments & Wallet Balance',
  blocks: [
    p('Success Studio may offer different payment methods and an in-app wallet feature.'),
    p('By making a payment, customers agree that:'),
    ul([
      'Payments must be made through officially supported payment methods.',
      'Customers must provide accurate payment information.',
      'Wallet balances must be used according to the available platform features.',
      'Customers must not attempt fraudulent transactions, chargeback abuse, or payment manipulation.',
    ]),
    p('Wallet balances represent funds recorded within the Success Studio platform for eligible transactions. They are not bank deposits or independent financial accounts.'),
    p('Wallet balances are not transferable between users unless explicitly supported by the platform.'),
    p('Success Studio reserves the right to investigate suspicious transactions and temporarily restrict affected accounts or balances when reasonably necessary for security or fraud prevention.'),
  ],
};

const S8: PolicySection = {
  heading: '8. Refund & Cancellation Policy',
  blocks: [
    p('We aim to provide reliable services and resolve genuine customer concerns fairly.'),
    p('The following conditions apply to refunds and cancellations:'),
    ul([
      'Customers may request cancellation before an order has entered processing.',
      'Orders that have already started processing may not be eligible for cancellation or a full refund.',
      'If Success Studio is unable to deliver a paid service, the customer may be eligible for a refund or an appropriate account credit.',
      'For partially completed orders, any eligible refund will be assessed according to the undelivered portion of the service.',
      'Refund requests involving incorrect customer information or customer-caused issues may be declined where appropriate.',
      'Duplicate payments and verified payment errors will be investigated and corrected where applicable.',
    ]),
    p('All refund requests are subject to verification and review.'),
    p('Refund Turnaround Time: Approved refunds for canceled or undelivered orders are processed instantly upon cancellation or approval back to the customer’s Success Studio wallet balance.'),
    p('Nothing in this policy limits any consumer rights that cannot legally be excluded under applicable law.'),
    p('To request a refund or report a payment issue, contact:'),
    bold('channelaccess.ytsuccessstudio@gmail.com'),
  ],
};

const S9: PolicySection = {
  heading: '9. YouTube Channel Requirements',
  blocks: [
    p('Customers are responsible for ensuring that their YouTube channels meet the requirements of the services they purchase.'),
    p('Customers should:'),
    ul([
      'Provide valid and accessible channel links.',
      'Maintain appropriate channel settings.',
      'Ensure that submitted content and channel activities comply with YouTube policies.',
      'Avoid making unauthorized changes that may interfere with an active order.',
      'Follow applicable YouTube monetization and content guidelines.',
    ]),
    p("Success Studio does not own or control customers' YouTube channels."),
    p('We do not guarantee that YouTube will retain any particular number of views, subscribers, watch hours, or other channel metrics.'),
    p('YouTube may independently adjust, remove, or invalidate engagement metrics.'),
  ],
};

const S10: PolicySection = {
  heading: '10. Monetization Disclaimer',
  blocks: [
    p('Success Studio may provide channel monetization assistance, guidance, and related services.'),
    p('However:'),
    ul([
      'YouTube independently determines eligibility for the YouTube Partner Program.',
      'We do not guarantee monetization approval.',
      'We cannot guarantee approval within a specific timeframe.',
      "Monetization decisions remain entirely under YouTube's control.",
      "Customers must comply with YouTube's current monetization policies and eligibility requirements.",
    ]),
    p('Where monetization assistance is offered, Success Studio may review the channel and identify potential issues before advising customers on the next steps.'),
    p('Purchasing a service does not guarantee acceptance into the YouTube Partner Program.'),
  ],
};

const S11: PolicySection = {
  heading: '11. User Responsibilities & Prohibited Activities',
  blocks: [
    p('Users agree not to:'),
    ul([
      'Use the application for unlawful or fraudulent activities.',
      'Provide false or misleading information.',
      'Attempt unauthorized access to our systems.',
      'Interfere with application functionality or security.',
      'Exploit bugs, technical vulnerabilities, or payment errors.',
      'Misuse promotional offers or wallet features.',
      'Resell or redistribute services without authorization.',
      'Use our platform in a manner that violates applicable laws or relevant platform policies.',
    ]),
    p('Success Studio may take appropriate action against accounts involved in prohibited activities.'),
  ],
};

const S12: PolicySection = {
  heading: '12. Account Suspension & Termination',
  blocks: [
    p('We reserve the right to suspend, restrict, or terminate user accounts when:'),
    ul([
      'A user violates these Terms & Conditions.',
      'Fraudulent or suspicious activities are detected.',
      'Payment abuse or unauthorized transactions occur.',
      'An account creates security risks.',
      'Continued access may expose the business or other users to legal or operational risks.',
    ]),
    p('Where reasonably possible, users may be notified of the reason for an account restriction.'),
    p('Any remaining eligible balance or outstanding service obligations will be handled in accordance with applicable law and our refund policy.'),
  ],
};

const S13: PolicySection = {
  heading: '13. Intellectual Property',
  blocks: [
    p('All original content, branding, logos, designs, application interfaces, website materials, educational resources, and other intellectual property belonging to Success Studio are protected by applicable intellectual property laws.'),
    p('Users may not copy, reproduce, distribute, modify, sell, or commercially exploit our proprietary materials without prior written permission.'),
    p('Unauthorized use of our business name, branding, or copyrighted materials is prohibited.'),
  ],
};

const S14: PolicySection = {
  heading: '14. Privacy & Data Protection',
  blocks: [
    p('We respect the privacy of our customers.'),
    p('Information collected through our application and website may be used for:'),
    ul([
      'Creating and managing user accounts.',
      'Processing and managing orders.',
      'Providing customer support.',
      'Managing payments and wallet transactions.',
      'Improving our services and application functionality.',
      'Preventing fraud and maintaining platform security.',
    ]),
    p('We handle personal information in accordance with our Privacy Policy and applicable data protection requirements.'),
    p('Customers should review our Privacy Policy to understand how their information is collected, used, and protected.'),
  ],
};

const S15: PolicySection = {
  heading: '15. Limitation of Liability',
  blocks: [
    p('Success Studio strives to provide reliable services and maintain application availability.'),
    p('However, we shall not be responsible for:'),
    ul([
      'YouTube policy changes or enforcement decisions.',
      'Changes to channel metrics made by YouTube.',
      'Monetization rejection or removal by YouTube.',
      'Temporary application downtime or technical interruptions.',
      'Delays caused by circumstances beyond our reasonable control.',
      'Losses arising from inaccurate information provided by customers.',
      "Unauthorized access resulting from a customer's failure to protect their account credentials.",
    ]),
    p('To the maximum extent permitted by applicable law, Success Studio shall not be liable for indirect, incidental, or consequential losses arising from the use of our application or services.'),
    p('Nothing in these terms excludes liability that cannot legally be excluded.'),
  ],
};

const S16: PolicySection = {
  heading: '16. Service Availability & Modifications',
  blocks: [
    p('We reserve the right to update, modify, suspend, or discontinue any part of our application, website, or services when necessary.'),
    p('We may also introduce new features, service categories, pricing structures, and operational requirements.'),
    p('We will make reasonable efforts to maintain service availability, but uninterrupted access cannot be guaranteed.'),
  ],
};

const S17: PolicySection = {
  heading: '17. Third-Party Platforms & External Services',
  blocks: [
    p('Our application and services may interact with third-party platforms, including YouTube and Google services.'),
    p('These platforms operate independently and have their own terms, conditions, and privacy policies.'),
    p('Success Studio does not control third-party platform operations, decisions, availability, or policy enforcement.'),
    p('Customers are responsible for reviewing and complying with the terms of the platforms they use.'),
  ],
};

const S18: PolicySection = {
  heading: '18. Changes to These Terms',
  blocks: [
    p('Success Studio reserves the right to update or revise these Terms & Conditions from time to time.'),
    p('Updated terms will be published through our website or application.'),
    p('The revised terms will become effective upon publication unless otherwise stated.'),
    p('Continued use of our services after an update constitutes acceptance of the revised terms, to the extent permitted by applicable law.'),
  ],
};

const S19: PolicySection = {
  heading: '19. Governing Law & Jurisdiction',
  blocks: [
    p('These Terms & Conditions shall be governed by and interpreted in accordance with the laws of the Islamic Republic of Pakistan.'),
    p('Any disputes arising from the use of our application or services shall be subject to the jurisdiction of the competent courts in Pakistan, subject to applicable consumer protection laws.'),
  ],
};

const S20: PolicySection = {
  heading: '20. Contact Information',
  blocks: [
    p('If you have questions, concerns, complaints, or requests regarding these Terms & Conditions, you can contact us through the following official channels:'),
    p('Registered Business Name: YT Success Studio (Pvt) Ltd.'),
    p('App Name: Success Studio'),
    p('Website: https://ytsuccessstudio.com'),
    p('Support Email: contact.ytsuccessstudio@gmail.com'),
    p('Business Address: Portion # 1, AL Hafeez Plaza Near Haji Iqbal Masjid, New Chakra, Rawalpindi, Pakistan'),
    p('We aim to review customer inquiries and provide appropriate assistance through our official support channels.'),
  ],
};

export const POLICIES: PolicyDoc[] = [
  {
    slug: 'terms',
    title: 'Terms & Conditions',
    summary: 'Full terms · all 20 sections',
    header: [
      'Effective Date: November 11, 2026',
      'Registered Business Name: YT Success Studio (Pvt) Ltd.',
      'App Name: Success Studio',
      'Website: https://ytsuccessstudio.com',
      'Business Address: Portion # 1, AL Hafeez Plaza Near Haji Iqbal Masjid, New Chakra, Rawalpindi, Pakistan',
      'Contact Email: contact.ytsuccessstudio@gmail.com',
    ],
    sections: [
      S1, S2, S3, S4, S5, S6, S7, S8, S9, S10,
      S11, S12, S13, S14, S15, S16, S17, S18, S19, S20,
    ],
  },
  {
    slug: 'privacy',
    title: 'Privacy & Data Protection',
    summary: 'Section 14 of the Terms',
    sections: [S14],
  },
  {
    slug: 'refund',
    title: 'Refund & Cancellation Policy',
    summary: 'Section 8 of the Terms',
    sections: [S8],
  },
  {
    slug: 'delivery',
    title: 'Service Delivery & Timelines',
    summary: 'Section 6 of the Terms',
    sections: [S6],
  },
  {
    slug: 'payments',
    title: 'Payments & Wallet Balance',
    summary: 'Section 7 of the Terms',
    sections: [S7],
  },
  {
    slug: 'channel-monetization',
    title: 'YouTube Channel & Monetization',
    summary: 'Sections 9 and 10 of the Terms',
    sections: [S9, S10],
  },
];

export function getPolicy(slug: string | undefined): PolicyDoc | undefined {
  return POLICIES.find((p) => p.slug === slug);
}
