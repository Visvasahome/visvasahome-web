import React from 'react';

/**
 * ProviderPrivacyPolicyContent component
 * Renders the full Privacy Policy for Service Professionals (Providers / Partners)
 * Last updated: 7th April, 2025
 */
export default function ProviderPrivacyPolicyContent({
  docH1,
  docLastUpdated,
  docPreamble,
  sectionGap,
  sectionH2,
  bodyP,
}) {
  return (
    <div id="privacy-policy">
      <div style={{ marginBottom: 28, textAlign: 'center' }}>
        <h1 style={docH1}>PRIVACY POLICY</h1>
        <p style={docLastUpdated}>Last updated: 7th April, 2025</p>
      </div>

      {/* Preambles */}
      <p style={docPreamble}>
        Welcome to visvasahome’s privacy policy (&ldquo;Privacy Policy&rdquo; or &ldquo;Policy&rdquo;).
      </p>
      <p style={docPreamble}>
        This Policy outlines VisvasaHome Technologies Private Limited and its affiliates’ (collectively, &ldquo;visvasahome&rdquo;, &ldquo;we&rdquo; or &ldquo;us&rdquo;) practices in relation to the collection, storage, usage, processing, and disclosure of personal data that you have chosen to share with us when you access our mobile app visvasahome (&ldquo;Platform&rdquo;) or avail services that we offer you on or through the Platform (collectively, the &ldquo;Services&rdquo;).
      </p>
      <p style={docPreamble}>
        At visvasahome, we are committed to protecting your personal data and respecting your privacy. In order to provide you with Services, we have to collect and otherwise process certain data about you. This Policy explains how we process and use personal data about you.
      </p>
      <p style={docPreamble}>
        Please note that unless specifically defined in this Policy, capitalised terms shall have the same meaning ascribed to them in our Terms and Conditions agreed upon between you and visvasahome (&ldquo;Terms&rdquo;). Please read this Policy in consonance with the Terms.
      </p>
      <p style={docPreamble}>
        By using the Platform or Services, you confirm that you have read and agree to be bound by this Policy and consent to the process activities described under this Policy.
      </p>
      <p style={docPreamble}>
        Please refer to Section 1 to understand how the terms of this Policy apply to you.
      </p>

      {/* 1. BACKGROUND AND KEY INFORMATION */}
      <section id="1-background-and-key-information" data-toc style={sectionGap}>
        <h2 style={sectionH2}>1. BACKGROUND AND KEY INFORMATION</h2>
        <p style={bodyP}>
          <strong>(a) About Us:</strong><br />
          The Services are made available to you by visvasahome. If you have any questions about this Policy, how we process or handle your personal data, or otherwise, you may reach out to us with your queries, grievances, feedback, and comments at <a href="mailto:privacy@visvasahome.com" style={{ color: 'var(--primary)', textDecoration: 'none' }}>privacy@visvasahome.com</a> or contact our grievance officers whose details are provided below.
        </p>

        {/* Grievance Officers Card */}
        <div style={{
          marginTop: 18,
          marginBottom: 18,
          padding: '16px 20px',
          background: '#F9FAFB',
          border: '1px solid #E5E7EB',
          borderRadius: 8,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '12px 20px',
        }}>
          <div>
            <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 2 }}>Grievance Officer</div>
            <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#111827' }}>Richa Mohanty Rao</div>
          </div>
          <div>
            <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 2 }}>Designation</div>
            <div style={{ fontSize: '0.86rem', color: '#424242' }}>General Counsel</div>
          </div>
          <div>
            <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 2 }}>Email Address</div>
            <a href="mailto:privacy@visvasahome.com" style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--primary)', textDecoration: 'none' }}>privacy@visvasahome.com</a>
          </div>
        </div>

        <p style={bodyP}>
          <strong>(b) How this Policy applies:</strong><br />
          This Policy applies to service professionals who use or want to use the Platform for providing their services to individual customers. For the avoidance of doubt, references to &ldquo;you&rdquo; across this Policy are to a service professional that uses or seeks to use our Platform to render their services.
        </p>
        <p style={bodyP}>
          <strong>(c) Review and Updates:</strong><br />
          We regularly review and update our Privacy Policy, and we request you to regularly review this Policy. It is important that the personal data we hold about you is accurate and current. Please keep us informed if your personal data changes during your relationship with us.
        </p>
        <p style={bodyP}>
          <strong>(d) Third-Party Services:</strong><br />
          The Platform may include links to third-party websites, plug-ins, services, and applications (&ldquo;Third-Party Services&rdquo;). Clicking on those links or enabling those connections may allow third parties to collect or share data about you. We do not control these Third-Party Services and are not responsible for their privacy statements. When you leave the Platform or access third-party links through the Platform, we encourage you to read the privacy policy of such third-party service providers.
        </p>
      </section>

      {/* 2. PERSONAL DATA THAT WE COLLECT */}
      <section id="2-personal-data-that-we-collect" data-toc style={sectionGap}>
        <h2 style={sectionH2}>2. PERSONAL DATA THAT WE COLLECT</h2>
        <p style={bodyP}>
          <strong>(a)</strong> We collect different types of personal data about you. This includes but is not limited to:
        </p>
        <div style={{ paddingLeft: 18, marginBottom: 16 }}>
          <p style={{ ...bodyP, marginBottom: 8 }}>
            <strong>(i) Contact Data</strong>, such as email addresses, phone numbers, and permanent address.
          </p>
          <p style={{ ...bodyP, marginBottom: 8 }}>
            <strong>(ii) Certain Types of Health Data</strong>, such as the status of your Covid-19 vaccination and details of your illness history.
          </p>
          <p style={{ ...bodyP, marginBottom: 8 }}>
            <strong>(iii) Identity and Profile-related Data</strong>, such as your name, mobile number, gender, date of birth, age, phone book details, address, zip code, description of services provided, headline for profile, content and information about your business including photographs and videos, work experience, current salary details, details of your training certifications, government-issued identifiers (such as voter IDs, Aadhaar details, PAN details), education records, employment records, verification reports, employment references, travel preferences, language preferences, information from testimonials, polls, surveys, and feedbacks.
          </p>
          <p style={{ ...bodyP, marginBottom: 8 }}>
            <strong>(iv) Insurance Data</strong>, such as details of the insured, unique identification numbers of the primary insured, date of enrolment, relationship of family with primary insured, name of nominee and relationship with insured person, mobile number, and email address.
          </p>
          <p style={{ ...bodyP, marginBottom: 8 }}>
            <strong>(v) Loan Application Data</strong>, which includes government-issued identifiers (such as Aadhar card details and PAN card details), permanent address, current address, NACH details, signed cheque, cancelled cheque, bank statement details, passbook details, and relationship proof documents.
          </p>
          <p style={{ ...bodyP, marginBottom: 8 }}>
            <strong>(vi) Technical Data</strong>, which includes your IP address, internet service provider, device ID, device type, domain name, details of operating system, browser type, date and time stamp of accessing the Platform, device metadata, location data, and mobile applications used by you.
          </p>
          <p style={{ ...bodyP, marginBottom: 8 }}>
            <strong>(vii) Transaction Data</strong>, such as your transactional SMS data, credit or debit card details, GST details, PAN card details, bank details, bank statements, and credit information.
          </p>
          <p style={{ ...bodyP, marginBottom: 8 }}>
            <strong>(viii) Usage Data</strong>, which includes call logs, mobile application usage and activity data, call and chat records with customers and end-users, and email usage.
          </p>
        </div>
        <p style={bodyP}>
          <strong>(b)</strong> We also collect, use, and share aggregated data such as statistical or demographic data for any purpose. Aggregated data could be derived from your personal data but is not considered personal data under law as it does not directly or indirectly reveal your identity. However, if we combine or connect aggregated data with your personal data so that it can directly or indirectly identify you, we treat the combined data as personal data which will be used in accordance with this Policy.
        </p>
        <p style={bodyP}>
          <strong>(c) What happens if I refuse to provide my personal data?</strong><br />
          Where we need to collect personal data by law, or under the terms of a contract (such as the Terms), and you fail to provide that data when requested, we may not be able to perform the contract (for example, to provide you with the Services). In this case, we may have to cancel or limit your access to the Services, but we will notify you if this is the case at the time.
        </p>
      </section>

      {/* 3. HOW DO WE COLLECT PERSONAL DATA? */}
      <section id="3-how-do-we-collect-personal-data" data-toc style={sectionGap}>
        <h2 style={sectionH2}>3. HOW DO WE COLLECT PERSONAL DATA?</h2>
        <p style={bodyP}>
          We use different methods to collect personal data from and about you including through:
        </p>
        <p style={bodyP}>
          <strong>(a) Direct Interactions.</strong> You provide us your personal data when you interact with us. This includes personal data you provide when you:
        </p>
        <div style={{ paddingLeft: 18, marginBottom: 16 }}>
          <p style={{ ...bodyP, marginBottom: 6 }}>
            <strong>(i)</strong> create an account or profile with us at the time of registration;
          </p>
          <p style={{ ...bodyP, marginBottom: 6 }}>
            <strong>(ii)</strong> use the Platform or the Services;
          </p>
          <p style={{ ...bodyP, marginBottom: 6 }}>
            <strong>(iii)</strong> enter a promotion, user poll, or online surveys; or
          </p>
          <p style={{ ...bodyP, marginBottom: 6 }}>
            <strong>(iv)</strong> report a problem with the Platform and/or our Services, give us feedback, or contact us, or through testimonials.
          </p>
        </div>
        <p style={bodyP}>
          <strong>(b) Automated technologies or interactions.</strong> We automatically collect Technical Data about your equipment, browsing actions, and patterns each time you use the Services. We collect this personal data by using cookies, web beacons, pixel tags, server logs, and other similar technologies. We may also receive Technical Data about you if you visit other websites that employ our cookies.
        </p>
        <p style={bodyP}>
          <strong>(c) Third parties or publicly available sources.</strong> We will receive personal data about you from various third parties:
        </p>
        <div style={{ paddingLeft: 18, marginBottom: 16 }}>
          <p style={{ ...bodyP, marginBottom: 6 }}>
            <strong>(i)</strong> Technical Data from analytics providers such as Facebook, and advertising networks;
          </p>
          <p style={{ ...bodyP, marginBottom: 6 }}>
            <strong>(ii)</strong> Background verifiers;
          </p>
          <p style={{ ...bodyP, marginBottom: 6 }}>
            <strong>(iii)</strong> Credit information from credit bureaus (to the extent permitted by law); and
          </p>
          <p style={{ ...bodyP, marginBottom: 6 }}>
            <strong>(iv)</strong> Identity and profile-related data from publicly available sources.
          </p>
        </div>
      </section>

      {/* 4. HOW DO WE USE YOUR PERSONAL DATA? */}
      <section id="4-how-do-we-use-your-personal-data" data-toc style={sectionGap}>
        <h2 style={sectionH2}>4. HOW DO WE USE YOUR PERSONAL DATA?</h2>
        <p style={bodyP}>
          <strong>(a)</strong> We will only use your personal data when the law allows us to do so. Most commonly, we will use your personal data where we need to perform the Services, or where we need to comply with a legal obligation. We use your personal data for the following purposes:
        </p>
        <div style={{ paddingLeft: 18, marginBottom: 16 }}>
          <p style={{ ...bodyP, marginBottom: 6 }}><strong>(i)</strong> to verify your identity, and create your user account with us on the Platform at the time of registration;</p>
          <p style={{ ...bodyP, marginBottom: 6 }}><strong>(ii)</strong> to assess the performance of your services rendered to customers;</p>
          <p style={{ ...bodyP, marginBottom: 6 }}><strong>(iii)</strong> to monitor your activities on the Platform;</p>
          <p style={{ ...bodyP, marginBottom: 6 }}><strong>(iv)</strong> to monitor trends and personalise your experience;</p>
          <p style={{ ...bodyP, marginBottom: 6 }}><strong>(v)</strong> to improve the functionality of our Services based on the information and feedback we receive from you;</p>
          <p style={{ ...bodyP, marginBottom: 6 }}><strong>(vi)</strong> to improve and facilitate customer service to effectively respond to end users’ Service requests, grievances, and support needs;</p>
          <p style={{ ...bodyP, marginBottom: 6 }}><strong>(vii)</strong> to process payments;</p>
          <p style={{ ...bodyP, marginBottom: 6 }}><strong>(viii)</strong> to process loan applications (if any);</p>
          <p style={{ ...bodyP, marginBottom: 6 }}><strong>(ix)</strong> to undertake credit assessment risks for short-term credits provided by us to you;</p>
          <p style={{ ...bodyP, marginBottom: 6 }}><strong>(x)</strong> to help you avail a group personal accident insurance policy through us;</p>
          <p style={{ ...bodyP, marginBottom: 6 }}><strong>(xi)</strong> to send periodic notifications to manage our relationship with you including to notify you of changes to our Services, and to receive occasional company news and updates related to us or the Services;</p>
          <p style={{ ...bodyP, marginBottom: 6 }}><strong>(xii)</strong> to administer and protect our business and the Platform, including for troubleshooting, data analysis, system testing, and performing internal operations;</p>
          <p style={{ ...bodyP, marginBottom: 6 }}><strong>(xiii)</strong> to improve our business and delivery models;</p>
          <p style={{ ...bodyP, marginBottom: 6 }}><strong>(xiv)</strong> to perform our obligations that arise out of the arrangement we are about to enter or have entered with you;</p>
          <p style={{ ...bodyP, marginBottom: 6 }}><strong>(xv)</strong> to enforce our Terms;</p>
          <p style={{ ...bodyP, marginBottom: 6 }}><strong>(xvi)</strong> to market our Services to you;</p>
          <p style={{ ...bodyP, marginBottom: 6 }}><strong>(xvii)</strong> to comply with our legal obligations; and</p>
          <p style={{ ...bodyP, marginBottom: 6 }}><strong>(xviii)</strong> to respond to court orders, establish or exercise our legal rights, or defend ourselves against legal claims.</p>
        </div>
        <p style={bodyP}>
          <strong>(b)</strong> You agree and acknowledge that by using our Services and creating an account with us on the Platform, you authorise us, our associate partners, affiliates, and end-users or customers to contact you via email, phone, or otherwise. This is to enable us to provide the Services to our customers and end-users, provide you with marketing material, and ensure that you are aware of all the features of the Services.
        </p>
        <p style={bodyP}>
          <strong>(c)</strong> You agree and acknowledge that any and all information pertaining to you, whether or not you directly provide it to us (via the Services or otherwise), including but not limited to personal correspondence such as emails, instructions from you, etc., may be collected, compiled, and shared by us in order to render the Services to you. This may include but not be limited to vendors, social media companies, third-party service providers, storage providers, data analytics providers, consultants, lawyers, and auditors. We may also share this information with other entities in the visvasahome group in connection with the above-mentioned purposes.
        </p>
        <p style={bodyP}>
          <strong>(d)</strong> You agree and acknowledge that we may share data without your consent, when it is required by law or by any court or government agency or authority to disclose such information. Such disclosures are made in good faith and belief that it is reasonably necessary to do so for enforcing this Policy or the Terms, or in order to comply with any applicable laws and regulations.
        </p>
      </section>

      {/* 5. COOKIES */}
      <section id="5-cookies" data-toc style={sectionGap}>
        <h2 style={sectionH2}>5. COOKIES</h2>
        <p style={bodyP}>
          <strong>(a)</strong> Cookies are small files that a site or its service provider transfers to your device’s hard drive through your web browser (if you permit it to) that enables the sites or service provider’s systems to recognise your browser and capture and remember certain information.
        </p>
        <p style={bodyP}>
          <strong>(b)</strong> We use cookies to help us distinguish you from other users of the Platform, understand and save your preferences for future visits, keep track of advertisements and compile aggregate data about site traffic and site interaction so that we can offer you a seamless user experience. We may contact third-party service providers to assist us in better understanding our site visitors. These service providers are not permitted to use the information collected on our behalf except to help us conduct and improve our business.
        </p>
        <p style={bodyP}>
          <strong>(c)</strong> Additionally, you may encounter cookies or other similar devices on certain pages of the Platform that are placed by third parties. We do not control the use of cookies by third parties. If you send us personal correspondence, such as emails, or if other users or third parties send us correspondence about your activities or postings on the Platform, we may collect such information within a file specific to you.
        </p>
      </section>

      {/* 6. DISCLOSURES OF YOUR PERSONAL DATA */}
      <section id="6-disclosures-of-your-personal-data" data-toc style={sectionGap}>
        <h2 style={sectionH2}>6. DISCLOSURES OF YOUR PERSONAL DATA</h2>
        <p style={bodyP}>
          <strong>(a)</strong> We may share your personal data with third parties set out below for the purposes set out in Section 4:
        </p>
        <div style={{ paddingLeft: 18, marginBottom: 16 }}>
          <p style={{ ...bodyP, marginBottom: 8 }}>
            <strong>(i) Internal third parties</strong>, which are other companies within the visvasahome group of companies.
          </p>
          <p style={{ ...bodyP, marginBottom: 8 }}>
            <strong>(ii) External third parties</strong> such as:
          </p>
          <div style={{ paddingLeft: 18, marginBottom: 8 }}>
            <p style={{ ...bodyP, marginBottom: 6 }}>
              &bull; trusted third parties such as our associate partners, and service providers that provide services for us or on our behalf. This includes hosting and operating our Platform, providing marketing assistance, conducting our business, processing payments and transaction-related processes, transmitting content, conducting credit-assessment risks for short term credits availed by you from us, processing your insurance-related claims, and to enable us to provide the Services to our end-users or customers;
            </p>
            <p style={{ ...bodyP, marginBottom: 6 }}>
              &bull; Customers who seek to use or have used the services you choose to offer through the Platform;
            </p>
            <p style={{ ...bodyP, marginBottom: 6 }}>
              &bull; analytic service providers and advertising networks that conduct web analytics to help us improve our Platform and Services. These analytics providers may use cookies and other technologies to perform their services; and
            </p>
            <p style={{ ...bodyP, marginBottom: 6 }}>
              &bull; regulators and other bodies, as required by law or regulation.
            </p>
          </div>
        </div>
        <p style={bodyP}>
          <strong>(b)</strong> We require all third parties to respect the security of your personal data and to treat it in accordance with the law. We do not allow our third-party service providers to use your personal data for their own purposes and only permit them to process your personal data for specified purposes and in accordance with our instructions.
        </p>
      </section>

      {/* 7. ACCESS AND UPDATING YOUR PERSONAL DATA */}
      <section id="7-access-and-updating-your-personal-data" data-toc style={sectionGap}>
        <h2 style={sectionH2}>7. ACCESS AND UPDATING YOUR PERSONAL DATA</h2>
        <p style={bodyP}>
          You hereby warrant that all personal data that you provide us with is accurate, up-to-date, and true. When you use our Services, we make best efforts to provide you with the ability to access and correct inaccurate or deficient data, subject to any legal requirements.
        </p>
      </section>

      {/* 8. TRANSFERS OF YOUR PERSONAL DATA */}
      <section id="8-transfers-of-your-personal-data" data-toc style={sectionGap}>
        <h2 style={sectionH2}>8. TRANSFERS OF YOUR PERSONAL DATA</h2>
        <p style={bodyP}>
          <strong>(a)</strong> We comply with applicable laws in respect of storage and transfers of personal data. As a part of your use of the Services, the information and personal data you provide to us may be transferred to and stored in countries other than the country you are based in. This may happen if any of our servers are from time to time located in a country other than the one you are based, or one of our service providers is located in a country other than one you are based in.
        </p>
        <p style={bodyP}>
          <strong>(b)</strong> By submitting your information and personal data to us, you agree to the transfer, storage, and processing of such information and personal data in the manner described above.
        </p>
      </section>

      {/* 9. DATA SECURITY */}
      <section id="9-data-security" data-toc style={sectionGap}>
        <h2 style={sectionH2}>9. DATA SECURITY</h2>
        <p style={bodyP}>
          We implement appropriate security measures to protect your personal data from unauthorised access, and follow standards prescribed by applicable law.
        </p>
      </section>

      {/* 10. YOUR RIGHTS IN RELATION TO YOUR PERSONAL DATA */}
      <section id="10-your-rights-in-relation-to-your-personal-data" data-toc style={sectionGap}>
        <h2 style={sectionH2}>10. YOUR RIGHTS IN RELATION TO YOUR PERSONAL DATA</h2>
        <p style={bodyP}>
          <strong>(a) Access and Updating your Personal Data:</strong><br />
          You hereby warrant that all personal data that you provide us with is accurate, up-to-date, and true. When you use our Services, we make best efforts to provide you with the ability to access and correct inaccurate or deficient data, subject to any legal requirements. You can request visvasahome for a copy of your personal data by sending an email to <a href="mailto:privacy@visvasahome.com" style={{ color: 'var(--primary)', textDecoration: 'none' }}>privacy@visvasahome.com</a>. visvasahome may take up to 7 (seven) working days respond to such request.
        </p>
        <p style={bodyP}>
          <strong>(b) Opting-out of Marketing and Promotional Communications:</strong><br />
          When we send you marketing and promotional content through email, we make best efforts to provide you with the ability to opt-out of such communications by using the opt-out instructions provided in such emails. You understand and acknowledge that it may take us up to 10 (Ten) business days to give effect to your opt-out request. Please note that we may still send you emails about your user account or any Services you have requested or received from us.
        </p>
      </section>

      {/* 11. DATA RETENTION */}
      <section id="11-data-retention" data-toc style={sectionGap}>
        <h2 style={sectionH2}>11. DATA RETENTION</h2>
        <p style={bodyP}>
          <strong>(a)</strong> You agree and acknowledge that your personal data will continue to be stored and retained by us for as long as necessary to fulfil our stated purpose(s) and for a reasonable period after the termination of your account on the Platform or access to the Services to comply with our legal rights and obligations.
        </p>
        <p style={bodyP}>
          <strong>(b)</strong> In some circumstances, we may aggregate your personal data (so that it can no longer be associated with you) for research or statistical purposes, in which case we may use this information indefinitely without further notice to you.
        </p>
      </section>

      {/* 12. DELETION OF ACCOUNT AND PERSONAL DATA */}
      <section id="12-deletion-of-account-and-personal-data" data-toc style={sectionGap}>
        <h2 style={sectionH2}>12. DELETION OF ACCOUNT AND PERSONAL DATA</h2>
        <p style={bodyP}>
          Notwithstanding anything contained in the Terms, you may delete your account as well as your personal data stored with visvasahome by sending an email to <a href="mailto:privacy@visvasahome.com" style={{ color: 'var(--primary)', textDecoration: 'none' }}>privacy@visvasahome.com</a>. visvasahome may take up to 7 (seven) working days to process your request. Once your account is deleted, you will lose access to all Services. For avoidance of doubt, it is hereby clarified that all data with respect to transactions performed by you on the Platform will be retained in accordance with applicable law.
        </p>
      </section>

      {/* 13. BUSINESS TRANSITIONS */}
      <section id="13-business-transitions" data-toc style={sectionGap}>
        <h2 style={sectionH2}>13. BUSINESS TRANSITIONS</h2>
        <p style={bodyP}>
          You are aware that in the event we go through a business transition, such as a merger, acquisition by another organisation, or sale of all or a portion of our assets, your personal data might be among the assets transferred.
        </p>
      </section>

      {/* 14. UPDATES TO THIS POLICY */}
      <section id="14-updates-to-this-policy" data-toc style={sectionGap}>
        <h2 style={sectionH2}>14. UPDATES TO THIS POLICY</h2>
        <p style={bodyP}>
          <strong>(a)</strong> We may occasionally update this Policy. If we make changes to this Policy, we will notify you through the Platform or through other means, such as email. To the extent permitted under applicable law, by using our Platform after such notice, you consent to updates made to this Policy.
        </p>
        <p style={bodyP}>
          <strong>(b)</strong> We encourage you to periodically review this Policy for the latest information on our privacy practices.
        </p>
      </section>
    </div>
  );
}
