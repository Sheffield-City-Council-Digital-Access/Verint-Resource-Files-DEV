class CoreBusiness {
    constructor(id, name, description) {
      this.id = id;
      this.name = name;
      this.description = description;
    }
  }
  
  class ServiceBusiness extends CoreBusiness {
    constructor(id, name, description, subjects = []) {
      super(id, name, description);
      this.subjects = subjects;
    }
  }
  
  class MenuBusiness extends CoreBusiness {
    constructor(id, name, description, topics = []) {
      super(id, name, description);
      this.topics = topics;
    }
  }
  
  class ContentBusiness extends CoreBusiness {
    constructor(
      id,
      name,
      description,
      content,
      process,
      transfer,
      finish,
      meta,
      lastModified
    ) {
      super(id, name, description);
      this.content = content;
      this.process = process;
      this.transfer = transfer;
      this.finish = finish;
      this.meta = meta;
      this.lastModified = lastModified;
    }
  }
  
  class FormBusiness extends CoreBusiness {
    constructor(id, name, description, formName, meta, lastModified) {
      super(id, name, description);
      this.formName = formName;
      this.meta = meta;
      this.lastModified = lastModified;
    }
  }
  
  // --------- KEEP THIS AT THE TOP ------------------------------------------- \\
  // --- v - ADD SCRIPT BELOW THIS LINE - v ----------------------------------- \\
  
//#region Taxi Licensing

const applyHackneyCarriageVehicleLicence = new ContentBusiness(
  "applyHackneyCarriageVehicleLicence",
  "Apply - Hackney Carriage Vehicle Licence",
  "Guidance on applying for a hackney Carriage vehicle licence in Sheffield, including requirements, stages, costs, and collection.",
  `
  <h3>Overview</h3>
    <p>
      Customers must apply for a vehicle licence if they want to use a vehicle as a hackney carriage (taxi) in Sheffield. 
      Once granted, the licence is valid for a maximum of <strong>12 months</strong>. 
      The application is completed online via the Sheffield City Council website.
    </p>
    
    <p>
      Detailed information about all stages of applying for a hackney carriage Vehicle Licence can be found at:
      <a href="https://www.sheffield.gov.uk/licences-permits-registrations/taxi-licensing/private-hire-and-hackney-carriage-vehicles/hackney" target="_blank" rel="noopener noreferrer">
      Hackney carriage vehicle licence | Sheffield City Council</a>
    </p>
    
    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Hackney%20Carriage%20Vehicle%20Licence\`
        "
      >
            Send link to review further information
    </button>
    
    <p>
      A link to the online form to be completed can be found here:
      <a href="https://www.sheffield.gov.uk/licences-permits-registrations/taxi-licensing/private-hire-and-hackney-carriage-vehicles/applying-hackney-carriage/apply-new-licence" target="_blank" rel="noopener noreferrer">
      Apply for a new hackney carriage vehicle licence | Sheffield City Council</a>
    </p>
    
    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Apply%20New%20Hackney%20Carriage\`
        "
      >
            Send link to review further information
    </button>

  <h3>Key Points for Agents</h3>
    <p>
      The licence is for the <strong>vehicle only</strong> - separate licences are required for <strong>drivers</strong> and <strong>operators</strong>.
    </p>
    
    <p>
      As part of the process, the vehicle <strong>must pass a compliance test</strong> before a licence can be issued.
    </p>
    
    <p>Applications follow a <strong>3-stage process</strong>:<p>
      <ul>
        <li><strong>Apply</strong> - online form submitted</li>
        <li><strong>Process</strong> - council checks application, vehicle undergoes compliance test</li>
        <li><strong>Determine</strong> - decision made after test, after which a licence may be issued</li>
      </ul>

  <h3>Cost</h3>
    <p>
      The fee is <strong>£212</strong>. Payment is made online when submitting the application.
    </p>
    <br>

  <details class="accordion">
    <summary class="accordion-header">
      <h3>Before Applying</h3>
     <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
        <p>
          Vehicles must meet specific standards (for example, safety and design requirements).
        </p>
        <p>
          Customers are advised to check vehicle suitability before applying. Full details can be found here:
          <a href="https://www.sheffield.gov.uk/licences-permits-registrations/taxi-licensing/private-hire-and-hackney-carriage-vehicles/choosing-hackney-carriage"target="_blank" rel="noopener noreferrer">
          Choosing a hackney carriage | Sheffield City Council</a>
        </p>
        
          <button
            type="button"
            class="dform_widget email-btn dform_widget_type_button"
            aria-label="For further information send link"
            onclick="
              window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
                KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
                }interactionid=\${KDF.getParams().interactionid}&sel_service=Choosing%20Hackney%20Carriage\`
              "
            >
              Send link to review further information
        </button>
    </div>
    </details>

  <details class="accordion">
    <summary class="accordion-header">
      <h3>What Customers Need to Apply</h3>
     <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
        <p>Customers must provide: </p>
          <ul>
            <li><strong>V5C registration certificate (log book)</strong>, or keeper’s supplement if the vehicle is recently purchased </li>
            <li><strong>Basic DBS certificate</strong> (only if they do not already hold a taxi driver licence with the council)</li>
          </ul>
    </div>
  </details>

  <details class="accordion">
    <summary class="accordion-header">
      <h3>After Applying</h3>
     <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        The council will contact the customer <strong>within 5 working days</strong> with a <strong>vehicle compliance test appointment</strong>.
      </p>
      <p>
        Vehicles must attend and <strong>pass the compliance test</strong>.
      </p>
    </div>
  </details>

  <details class="accordion">
    <summary class="accordion-header">
      <h3>Issuing the Licence</h3>
     <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>Once the vehicle passes the compliance test, the customer must provide:</p>
        <ul>
          <li><strong>Insurance certificate or insurance cover note</strong></li>
          <li><strong>Compliance certificate</strong></li>
        </ul>
      
      <p>
        The compliance test certificate is valid for <strong>14 days</strong>.
      </p>
      <p>
        The council will then issue the vehicle licence.
      </p>
    </div>
  </details>

  <details class="accordion">
    <summary class="accordion-header">
      <h3>Collecting the Licence</h3>
     <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Customers will be contacted by email to <strong>arrange collection</strong>.
      </p>
      <p>
        The licence includes a <strong>plate, bracket, clips, and signage</strong>, so it <strong>must be collected in person</strong>, it cannot be posted.
      </p>
      <p>
        Someone else can collect it on their behalf if arranged in advance.
      </p>
    </div>
  </details>

  <h3>Related Information</h3>
  <p>
    <strong>Insurance information</strong>
  </p>
  <p>
    Your hackney carriage must have the correct insurance in place to carry passengers 
    for hire and reward.
  </p>
  <p>
    This should be a valid insurance certificate or cover note confirming that you, 
    or a licensed driver, are insured to drive the vehicle and detailing the purposes 
    for which it can be used.
  </p>
    
  `,

  { buttonLabel: "Apply Hackney Carriage Vehicle Licence", formName: "apply_hackney_carriage" },
  { typeKey: "" },
  { typeKey: "hackney_carriage_information_provided" },
  {
    type: "Apply",
    keywords: [
      "hackney carriage",
      "hackney",
      "taxi vehicle licence",
      "taxi licensing",
      "hackney carriage application",
      "vehicle compliance test",
      "licence",
      "taxi licence",
      "apply HC",
      "vehicle licensing process",
      "taxi vehicle permit",
      "HC application",
      "taxi",
      "vehcle",
      "licnce",
      "license",
      "hckney",
      "hackny",
      "licens",
      "vehicle compliance",
    ],
    categories: ["Business", "Taxi Licensing"],
  },
  { date: "05/06/2026", name: "Liz Taster" }
);


const applyKnowledgeTest = new ContentBusiness(
  "applyKnowledgeTest",
  "Apply - Knowledge Test",
  "Information on applying for the taxi driver Knowledge Test, including requirements, cost, and process.",
  
  `<h3>Overview</h3>
    <p>
      The Knowledge Test is part of the process for applying for a new taxi driver licence. It is designed 
      to assess whether applicants have a good understanding of the local area and key responsibilities required 
      to work as a taxi or private hire driver.
    </p>
    <p>
      Applicants must pass the Knowledge Test as part of Stage Two of the taxi driver licensing process, 
      and forms part of assessing whether an applicant is “fit and proper” to hold a taxi driver licence.
    </p>
    <p>
      Additional information and a link to apply can be found here: 
      <a href="https://www.sheffield.gov.uk/licences-permits-registrations/taxi-licensing/taxi-drivers/applying-new-taxi-driver-licence/knowledge-test" target="_blank" rel="noopener noreferrer">
      Knowledge Test | Sheffield City Council</a>
    </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Taxi%20Knowledge%20Test\`
        "
      >
            Send link to review further information
    </button>

    <h3>How to Apply</h3>
      <p>
        The Knowledge Test must be booked <strong>online</strong>.
      </p>
      <p>
        Applicants need to <strong>make an appointment</strong> to take the test.
      </p>
      <p>
        Payment is made as part of the online application.
      </p>
      <p>
        If an applicant arrives late for their appointment, the test will not take place and the fee will not be refunded.
      </p>

    <h3>Cost</h3>
      <p>
        The fee to take the Knowledge Test is <strong>£87</strong>.
      </p>
      <p>
        If the applicant fails, the fee is <strong>non-refundable</strong> and must be paid again to retake the test.
      </p>
    

  <details class="accordion">
    <summary class="accordion-header">
      <h3>What the Knowledge Test Covers</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>Applicants are expected to demonstrate knowledge of:</p>
        <ul>
          <li>Routes within Sheffield</li>
          <li>Places of interest</li>
          <li>Highway Code</li>
          <li>Road safety</li>
          <li>Safeguarding responsibilities</li>
        </ul>
    
      <p>
        Drivers should be able to navigate the city without relying on satnav or other electronic navigation devices.
      </p>
    </div>
  </details>  


  <details class="accordion">
    <summary class="accordion-header">
      <h3>Test Format and Requirements</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        The test is computer-based and taken at a council office.
      </p>
      <p>
        Applicants must score at least <strong>80% in each section</strong> to pass.
      </p>
      <p>
        The test result is valid for <strong>one year</strong> from the pass date.
      </p>
    </div>
  </details>
 
 
<details class="accordion">
    <summary class="accordion-header">
      <h3>Eligibility and Requirements to Apply</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>Before applying for the Knowledge Test, applicants must:</p>
      <ul>
        <li>Be <strong>over 21 years of age</strong></li>
        <li>Have completed and passed:</li>
        <ul>
          <li>Level 2 Certificate in Introduction to the Role of the Professional Taxi and Private Hire Driver</li>
          <li>Safeguarding training</li>
          <li>Disability Awareness training</li>
        </ul>
      </ul>

      <p>Applicants must also provide:</p>
        <ul>
          <li>DVLA driving licence number (held for at least 12 months)</li>
          <li>A photo of their DVLA driving licence</li>
          <li>A passport-style photograph</li>
        </ul>
    </div>
  </details>
 

  <details class="accordion">
    <summary class="accordion-header">
      <h3>Outcome</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        All required tests and checks must be successfully completed and passed before a new taxi driver licence application can be submitted.
      </p>
      <p>
        For information on applying for a new taxi driver licence, visit:
        <a href="https://www.sheffield.gov.uk/licences-permits-registrations/taxi-licensing/taxi-drivers/applying-new-taxi-driver-licence" target="_blank" rel="noopener noreferrer">
           Applying for a new taxi driver licence | Sheffield City Council</a>      
        </a>
        <br>
        <button
          type="button"
          class="dform_widget email-btn dform_widget_type_button"
          aria-label="Send link to applying for a new taxi driver licence"
          onclick="
                window.location.href = \`${window.location.protocol}//${window.location.hostname}/form/launch/send_link_to_service?${
                  KDF.getParams().customerid ? `customerid=${KDF.getParams().customerid}&` : ''
                }interactionid=${KDF.getParams().interactionid}&sel_service=Applying%20New%20Taxi%20Driver\`
              "
        >
          Send link to review further information
        </button>
      </p>
    </div>
  </details>

    `,

  { buttonLabel: "Apply for Knowledge Test", formName: "apply_knowledge_test" },
  { typeKey: "" },
  { typeKey: "knowledge_test_information_provided" },
  {
    type: "Apply",
    keywords: [
      "Knowledge Test",
      "Knowledge",
      "Test",
      "Taxi driver licence",
      "taxi",
      "driver",
      "licence",
      "Private hire",
      "hackney carriage",
      "licensing",
      "Taxi test",
      "application",
      "Book knowledge test",
      "Taxi exam",
      "Driver assessment",
      "Taxi licence test",
      "KnowledgeTest",
      "knowlege",
      "tst",
      "knowlegeTest",
      "knwledge",
      "liscence",
      "lisence",
    ],
    categories: ["Business", "Taxi Licensing"]
  },
  { date: "21/09/2026", name: "Andy Walker" }
);


const applyPrivateHireOperatorLicence = new ContentBusiness(
  "applyPrivateHireOperatorLicence",
  "Apply - Private Hire Operator Licence",
  "Details of how to apply to Sheffield City Council for a private hire operator licence.",
  `
  
  <h3>Overview</h3>
  
  <p>
    Customers must apply to Sheffield City Council for a private hire operator licence if they want to <strong>take bookings or supply drivers 
    for private hire vehicles</strong>. The council will assess whether the applicant is a “fit and proper” person to hold the licence, ensuring 
    they are suitable and do not pose a risk to public safety.
  </p>
  
  <p>
    Full details about the process and requirements can be found here: 
    <a href="https://www.sheffield.gov.uk/licences-permits-registrations/taxi-licensing/private-hire-operator/applying-new-private-hire-operator" target="_blank" rel="noopener noreferrer">
    Applying for a new private hire operator licence | Sheffield City Council</a> 
  </p>
  
    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Applying%20New%20Private%20Hire%20Operator\`
        "
      >
            Send link to review further information
    </button>

  <details class="accordion">
    <summary class="accordion-header">
      <h3>How to Apply</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>Customers need to:</p>
        <ol>
          <li>Download a copy of the <strong>private hire operator licence application form</strong> from the website.</li>
          <li>Submit the completed application form by email to <a href="mailto:taxilicensing@sheffield.gov.uk">taxilicensing@sheffield.gov.uk</a></li>
          <li>Once they have submitted an application, they will receive a questionnaire by email.</li>
          <li>Complete and submit the questionnaire and any additional supporting documents.</li>
          <li>Ensure all required information is provided, as the council will not process incomplete applications.</li>
        </ol>
    
      <p>
        The application form can be found on the council’s website, here: 
        <a href="https://www.sheffield.gov.uk/licences-permits-registrations/taxi-licensing/private-hire-operator/applying-new-private-hire-operator/apply" target="_blank" rel="noopener noreferrer">
        Apply for a new private hire operator licence | Sheffield City Council</a>
      </p>
    
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
            }interactionid=\${KDF.getParams().interactionid}&sel_service=Apply%20New%20Private%20Hire%20Operator\`
          "
        >
            Send link to review further information
      </button>

      <br>
      <p>As part of the application, the customer will need to provide business and applicant details, including: </p>
        <ul>
          <li>Company and contact information </li>
          <li>Details of directors/partners</li>
          <li>Operating address and trading name</li>
          <li>Number of vehicles to be operated </li>
        </ul>
    </div>
  </details>


<details class="accordion">
  <summary class="accordion-header">
    <h3>Eligibility Criteria</h3>
    <div class="accordion-icon"></div>
  </summary>
  <div class="accordion-content">
    <p>When applying, customers must demonstrate that they are suitable to operate a private hire business. This includes:</p>
    <ul>
      <li>We will consider the applicant's <strong>DBS check</strong> and take into account any convictions. Partnerships and company directors will be required to undertake an annual DBS check. Relevant convictions may be referred to the <strong>Licensing Sub-Committee</strong>.</li>
      <li>Declaring any <strong>criminal convictions</strong> for all applicants, directors or partners</li>
      <li>Having the <strong>legal right to work in the UK</strong></li>
      <li>Having appropriate <strong>tax registration</strong> (or being aware of requirements if they do not yet have a tax check code)</li>
      <li>Using a <strong>business name</strong> that is not the same as, or too similar to, one already used in Sheffield. Checks can be made against the public register of current Private Hire Operators in Sheffield.</li>
    </ul>
  </div>
</details>
 

<details class="accordion">
    <summary class="accordion-header">
      <h3>Supporting Documents Required</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>Applicants must provide the following (where applicable):</p>
        <ul>
          <li><strong>Basic DBS certificate</strong> for all directors (or DBS certificate number)</li>
          <li><strong>Right to work documentation</strong> for all business owners (this may need to be seen in person)</li>
          <li><strong>Tax check information</strong> or a 9-digit tax check code</li>
          <li><strong>Public liability insurance certificate</strong></li>
          <li><strong>Employers’ liability insurance</strong></li>
          <li><strong>Planning permission</strong> for operator premises, or confirmation it is not needed</li>
          <li>Proof of <strong>registration with the Information Commissioner’s Office (ICO)</strong></li>
        </ul>
    
      <p>
        Additional documents may be requested during the process.
      </p>
    </div>
  </details>
 

<details class="accordion">
    <summary class="accordion-header">
      <h3>Fees</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>The cost of the licence depends on:</p>
        <ul>
          <li>The <strong>duration of the licence</strong> (1 to 5 years)</li>
          <li>The <strong>number of vehicles operated</strong></li>
        </ul>
    
      <p>
        Fees vary depending on the duration of the licence and the number of vehicles operated. 
        Customers should refer to the fee table on the council website for current charges.
      </p>
      <p> 
        A full breakdown of fees can be found here: 
        <a href="https://www.sheffield.gov.uk/licences-permits-registrations/taxi-licensing/private-hire-operator/applying-new-private-hire-operator/apply" target="_blank" rel="noopener noreferrer">
        Apply for a new private hire operator licence | Sheffield City Council</a>
      </p>
    
      <p>Examples:</p>
        <ul>
          <li>1 year licenses range from £531 (1-10 vehicles) to £6,643 (over 250 vehicles)</li>
          <li>5 year licences range from £2,510 (1-10 vehicles) to £12,548 (over 250 vehicles)</li>
        </ul>
    </div>
  </details>
 

  <details class="accordion">
    <summary class="accordion-header">
      <h3>Processing the Application</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p> 
        The council will <strong>not process the application until all required documents are received</strong>. 
        Further information or documents may be requested during the assessment.
      </p>
    
      <p>
        The council will assess whether the applicant meets the <strong>fit and proper person standard</strong> before making a decision.
      </p>
    </div>
  </details>

  <h3>Key Information for Call Handling</h3>
    <ul>
      <li>Customers must apply <strong>before operating</strong> - it is illegal to accept bookings without a licence.</li>
      <li>Direct customers to the <strong>online application form</strong> for submission.</li>
      <li>Emphasise the importance of <strong>submitting all documents correctly</strong> to avoid delays.</li>
      <li>Remind customers that <strong>additional checks and documents may be required</strong>.</li>
      <li>Where applying as a company or partnership, <strong>all relevant individuals must meet the requirements</strong> (e.g. DBS and tax checks) </li>
      <li>Advise that fees vary based on <strong>fleet size and licence length</strong>.</li>
      <li>The appropriate fee payment link is issued after the renewal application has been received and the correct fee band has been determined.</li>
    </ul>

  <h3>Related Guidance</h3>
    <p>
      Customers can read the council’s <strong>Private Hire Operator and Vehicle Licence Policy</strong> for full details of requirements and standards. 
    </p>
    
    <p>
      This can be found here: 
      <a href="https://www.sheffield.gov.uk/sites/default/files/2025-02/private_hire_operator_and_private_hire_vehicle_licence_policy_0_2.pdf" target="_blank" rel="noopener noreferrer">
      Private Hire Operator and Vehicle Licence Policy</a>
    </p>
    
    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Private%20Hire%20Operator%20Policy\`
        "
      >
            Send link to review further information
    </button>
    
    `,

  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "taxi_operator_new_license_information_provided" },
  {
    type: "Apply",
    keywords: [
      "private hire operator licence",
      "apply private hire operator",
      "taxi licence",
      "PHO licence",
      "taxi",
      "operator",
      "licence",
      "private hire",
      "operator licence",
      "fleet size",
      "licence fees",
      "private hire operator",
      "ph operator",
      "taxi licensing",
      "apply taxi operator",
      "licence application form taxi",
      "operater",
      "privte",
      "liscence",
      "license",
    ],
    categories: ["Business", "Taxi Licensing"],
  },
  { date: "17/12/2026", name: "Liz Taster" }
);

const applyPrivateHireVehicleLicence = new ContentBusiness(
  "applyPrivateHireVehicleLicence",
  "Apply - Private Hire Vehicle Licence",
  "Guidance on applying for a private hire vehicle licence in Sheffield, including requirements, stages, costs, and collection.",
  `
  <h3>Overview</h3>
    <p>
      Customers must apply for a private hire vehicle licence if they want to use a vehicle for private hire services in Sheffield. 
      Once granted, the licence is valid for a maximum of <strong>12 months</strong>. 
      The application is completed online via the Sheffield City Council website.
    </p>
    
    <p>
      Detailed information about all stages of applying for a Private Hire Vehicle Licence can be found at:
      <a href="https://www.sheffield.gov.uk/licences-permits-registrations/taxi-licensing/private-hire-and-hackney-carriage-vehicles/private" target="_blank" rel="noopener noreferrer">
      Private hire vehicle licence | Sheffield City Council</a>
    </p>
    
    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Private%20Hire%20Vehicle%20Licence\`
        "
      >
            Send link to review further information
    </button>
    
    <p>
      A link to the online form to be completed can be found here:
      <a href="https://www.sheffield.gov.uk/licences-permits-registrations/taxi-licensing/private-hire-and-hackney-carriage-vehicles/applying-private-hire/apply-new-licence" target="_blank" rel="noopener noreferrer">
      Apply for a private hire vehicle licence | Sheffield City Council</a>
    </p>
    
    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Apply%20New%20Private%20Hire\`
        "
      >
            Send link to review further information
    </button>

  <h3>Key Points for Agents</h3>
    <p>
      The licence is for the <strong>vehicle only</strong> - separate licences are required for <strong>drivers</strong> and <strong>operators</strong>.
    </p>
    
    <p>
      As part of the process, the vehicle <strong>must pass a compliance test</strong> before a licence can be issued.
    </p>
    
    <p>Applications follow a <strong>3-stage process</strong>:<p>
      <ul>
        <li><strong>Apply</strong> - online form submitted</li>
        <li><strong>Process</strong> - council checks application, vehicle undergoes compliance test</li>
        <li><strong>Determine</strong> - decision made after test, after which a licence may be issued</li>
      </ul>

  <h3>Cost</h3>
    <p>
      The fee is <strong>£212</strong>. Payment is made online when submitting the application.
    </p>
    <br>

  <details class="accordion">
    <summary class="accordion-header">
      <h3>Before Applying</h3>
     <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
        <p>
          Vehicles must meet specific standards (for example, safety and design requirements).
        </p>
        <p>
          Customers are advised to check vehicle suitability before applying. Full details can be found here:
          <a href="https://www.sheffield.gov.uk/licences-permits-registrations/taxi-licensing/private-hire-and-hackney-carriage-vehicles/choosing-private-hire" target="_blank" rel="noopener noreferrer">
          Choosing a private hire vehicle | Sheffield City Council</a>
        </p>
            <button
                type="button"
                class="dform_widget email-btn dform_widget_type_button"
                aria-label="For further information send link"
                onclick="
                  window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
                    KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
                    }interactionid=\${KDF.getParams().interactionid}&sel_service=Choosing%20Private%20Hire\`
                  "
                >
                      Send link to review further information
            </button>
    </div>
    </details>

  <details class="accordion">
    <summary class="accordion-header">
      <h3>What Customers Need to Apply</h3>
     <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
        <p>Customers must provide:</p>
          <ul>
            <li><strong>V5C registration certificate (log book)</strong>, or keeper’s supplement if the vehicle is recently purchased </li>
            <li><strong>Basic DBS certificate</strong> (only if they do not already hold a taxi driver licence with the council)</li>
          </ul>
    </div>
  </details>

  <details class="accordion">
    <summary class="accordion-header">
      <h3>After Applying</h3>
     <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        The council will contact the customer <strong>within 5 working days</strong> with a <strong>vehicle compliance test appointment</strong>.
      </p>
      <p>
        Vehicles must attend and <strong>pass the compliance test</strong>.
      </p>
    </div>
  </details>

<details class="accordion">
  <summary class="accordion-header">
    <h3>Issuing the Licence</h3>
    <div class="accordion-icon"></div>
  </summary>
  <div class="accordion-content">
    <p>Once the vehicle passes the compliance test, the customer must provide:</p>
    <ul>
      <li><strong>Insurance certificate or insurance cover note</strong></li>
      <li><strong>Compliance certificate</strong></li>
    </ul>
    <p>
      The compliance certificate is valid for <strong>10 days</strong>.
    </p>
    <p>
      We will try and accommodate requests within 24 hours where possible.
    </p>
    <p>
      <strong>Insurance information</strong>
    </p>
    <p>
      Your private hire vehicle must have in place the correct insurance to carry passengers for hire and reward.
      <br>
      This is a valid insurance certificate or cover note that tells us that you, or a licensed driver, are insured to drive the vehicle and the purposes that it can be used for.
    </p>
    <p>
      The council will then issue the vehicle licence.
    </p>
  </div>
</details>

  <details class="accordion">
    <summary class="accordion-header">
      <h3>Collecting the Licence</h3>
     <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Customers will be contacted by email to <strong>arrange collection</strong>.
      </p>
      <p>
        The licence includes a <strong>plate, bracket, clips, and signage</strong>, so it <strong>must be collected in person</strong>, it cannot be posted.
      </p>
      <p>
        Someone else can collect it on their behalf if arranged in advance.
      </p>
    </div>
  </details>
      
      `,

  { buttonLabel: "Apply Private Hire Vehicle Licence", formName: "apply_private_hire" },
  { typeKey: "" },
  { typeKey: "private_hire_vehicle_licence_information_provided" },
  {
    type: "Apply",
    keywords: [
      "private hire",
      "PHV licence",
      "taxi vehicle licence",
      "taxi licensing",
      "private hire application",
      "vehicle compliance test",
      "licence",
      "taxi",
      "taxi licence",
      "apply PHV",
      "vehicle licensing process",
      "taxi vehicle permit",
      "PHV application",
      "vehcle",
      "licnce",
      "license",
      "prvate hire",
      "licens",
      "vehicle compliance",
    ],
    categories: ["Business", "Taxi Licensing"],
  },
  { date: "21/09/2026", name: "Andy Walker" }
);

const applyTaxiDriverLicence = new ContentBusiness(
  "applyTaxiDriverLicence",
  "Apply - Taxi Driver Licence",
  "Guidance for applying for a taxi driver licence to drive a private hire vehicle or hackney carriage in Sheffield.",
  `
  <h3>Overview</h3>
  <p>
    Customers must apply for a <strong>combined private hire and hackney carriage driver licence</strong> to drive a licensed hackney carriage or private hire vehicle in Sheffield.
  </p>
  <p>
    A licence will only be granted once the applicant has successfully completed all required stages of the application process.
    <strong>Applicants cannot drive a taxi while their application is being processed.</strong>
  </p>

<details class="accordion">
    <summary class="accordion-header">
      <h3>Eligibility and Pre‑Application Requirements</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Applicants must be <strong>over 21 years old</strong> and have held a DVLA driving licence for <strong>more than 12 months</strong>.
      </p>
    
      <p>Before applying, customers must complete stages 1 and 2 of the process, which include the following checks, tests, and qualifications:</p>
        <ul>
          <li>Taxi driver qualification:</li>
            <ul>
              <li>Certificate in Introduction to the Role of the Professional Taxi and Private Hire Driver (includes safeguarding and disability awareness)</li>
            </ul>
          <li>Proof of right to work in the UK</li>
          <li>Knowledge Test (local area knowledge, licensing conditions, highway code, safeguarding)</li>
          <li>Driving standards test</li>
          <li>Disclosure and Barring Service (DBS) check</li>
          <li>Criminal and motoring convictions check</li>
          <li>DVLA check</li>
          <li>Medical assessment confirming fitness to drive</li>
          <li>Provide a passport-sized photograph.</li>
        </ul>
        <p>
          Applicants must complete all required stages before they are eligible to submit a <strong>Stage 3 application</strong> to become a licensed driver.
        </p>

    </div>
  </details>
 
<details class="accordion">
    <summary class="accordion-header">
      <h3>How to Apply</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
    <p>
      Once all pre‑application requirements are completed, customers can submit their <strong>Stage 3 application</strong> for a new taxi driver licence.
    </p>
  
      <p>As part of the Stage 3 application, customers must provide all required documents, including:</p>
        <ul>
          <li>Proof of right to work (if not already verified)</li>
          <li>Current DVLA driving licence</li>
        </ul>
      <p>
        After submitting the application, an email link will be sent to pay the licence fee.
      </p>
    </div>
  </details>

<details class="accordion">
    <summary class="accordion-header">
      <h3>Costs</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>The <strong>fee depends on the licence duration</strong> chosen. Licences can be granted for 1, 2 or 3 years:</p>
        <ul>
          <li>1 year: £223</li>
          <li>2 years: £245</li>
          <li>3 years: £268</li>
        </ul>
    
      <p>
        Once an online application is completed, the customer will receive a separate email with a link to pay the relevant fee.
      </p>
    </div>
  </details>
    

  <h3>Key Information for Call Handling</h3>
    <ul>
      <li>Customers must complete all tests and checks before applying - the application cannot proceed without these.</li>
      <li>The process is structured in three stages, with the application only submitted their application at the final stage.</li>
      <li>Customers are not permitted to work as taxi drivers until their licence is approved.</li>
      <li>Payment is made after submitting the online form via a separate email link.</li>
      <li>Once a DBS certificate is obtained, the customer must sign up to the DBS Update 
      Service and maintain their subscription. Checks will be carried out before a badge 
      is issued and throughout the duration of the licence.</li>
    </ul>

  <h3>Useful Links</h3>
    <p>
      Detailed information about all stages of applying for a taxi driver licence can be found at:
      <a href="https://www.sheffield.gov.uk/licences-permits-registrations/taxi-licensing/taxi-drivers/applying-new-taxi-driver-licence"  rel="noopener noreferrer">
      Applying for a new taxi driver licence | Sheffield City Council</a>
    </p>
    
    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Applying%20New%20Taxi%20Driver\`
        "
      >
            Send link to review further information
    </button>

    <p>
      A link to the licensing policy and the online form that needs to be completed can be found here: 
      <a href="https://www.sheffield.gov.uk/licences-permits-registrations/taxi-licensing/taxi-drivers/applying-new-taxi-driver-licence/apply" target="_blank" rel="noopener noreferrer">
      Apply for a new taxi driver licence | Sheffield City Council</a>
    </p>
    
    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Apply%20New%20Taxi%20Driver\`
        "
      >
            Send link to review further information
    </button>



    `,

  { buttonLabel: "Apply Taxi Driver Licence", formName: "apply_taxi_driver_lice" },
  { typeKey: "" },
  { typeKey: "taxi_driver_new_license_information_provided" },
  {
    type: "Application",
    keywords: [
      "taxi driver",
      "driver",
      "taxi",
      "license",
      "licence",
      "private hire",
      "hackney carriage",
      "Sheffield taxi",
      "DVLA",
      "fit and proper test",
      "taxi application",
      "driver application",
      "knowledge test",
      "driving standards",
      "medical assessment",
      "right to work",
      "licensing policy",
      "apply taxi licence",
      "apply taxi license",
      "liscence",
      "lisence",
      "licnese",
      "taksi",
      "DBS",
    ],
    categories: ["Business", "Taxi Licensing"],
  },
  { date: "21/09/2026", name: "Andy Walker" }
);


  
const drivingStandardsTestGuide = new ContentBusiness(
  "drivingStandardsTestGuide",
  "Apply for Driving Standards Test",
  "Details of the Driving Standards Test - part of a taxi driver licence application.",
  `
  <h3>Overview</h3>
    <p>
      The <strong>Driving Standards Test</strong> is part of the process for applying for a <strong>new taxi driver licence</strong>. 
      It is designed to assess whether an applicant   can drive safely, competently, and to a standard above that expected of an average driver.
    </p>
    <p>
      Applicants must pass this test as part of Stage 2 of the “fit and proper” assessment required before submitting a taxi driver licence application.
    </p>
    <p>
      Once the Driving Standards Test is passed, applicants can proceed with the remaining requirements in Stage 2 of the taxi licensing process before 
      applying for their taxi driver licence.
    </p>

    <p>
      Further information and a link to apply can be found here: 
      <a href="https://www.sheffield.gov.uk/licences-permits-registrations/taxi-licensing/taxi-drivers/applying-new-taxi-driver-licence/driving" target="_blank" rel="noopener noreferrer">
      Driving standards test | Sheffield City Council</a> 
    </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Driving%20Standards%20Test\`
        "
      >
            Send link to review further information
    </button>


    <h3>How to Apply</h3>
    <p>
      Applications for the Driving Standards Test must be <strong>completed online</strong>.
    </p>
  
    <p>
      Applicants are required to provide a full DVLA driving licence number (held for at least 12 months)
    </p>
  
    <p>
      A <strong>fee of £75</strong> is payable at the point of application.
    </p>

    <p>
      Fees are not refunded if the applicant fails the test or if the applicant arrives late and the test cannot be carried out.
    </p>


<details class="accordion">
    <summary class="accordion-header">
      <h3>Eligibility Criteria</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
         <p>Applicants must:</p> 
      <ul>
        <li>Be at least 21 years old</li>
        <li>Have held a DVLA driving licence for at least 12 months</li>
        <li>Have already completed a Level 2 Certificate in the Introduction to the Role of the Professional Taxi and Private Hire Driver <em>and</em> 
            Safeguarding training</li>
      </ul>
    </div>
  </details>
 

<details class="accordion">
    <summary class="accordion-header">
      <h3>Test Details</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        The test is carried out by a driving standards examiner at the Council’s Transport Department.
      </p>

      <p>
        During the assessment <strong>applicants will be tested on practical driving ability and knowledge of road safety</strong>. 
        The test will include any three of the following manoeuvres:
      </p>
        <ul>
          <li>Emergency stop</li>
          <li>Left-hand reverse</li>
          <li>Right-hand reverse</li>
          <li>Turn in the road</li>
          <li>Reverse parking</li>
        </ul>
   
      <p>
        Applicants are also assessed on their knowledge of the Highway Code.
      </p>
  
      <p>
        To prepare, the Council recommends studying the Driving and Vehicle Standards Agency (DVSA) Official Guide to Driving.
      </p>
    </div>
  </details>

<details class="accordion">
    <summary class="accordion-header">
      <h3>Assessment Outcome</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        To pass the test, applicants must demonstrate a high standard of driving and road safety awareness.
      </p>

      <p>
        A <strong>passed Driving Standards Test is valid for one year</strong> from the date of passing.
      </p>

      <p>If an applicant fails:</p>
      <ul>
        <li>They may need to take additional lessons with a qualified instructor</li>
        <li>If additional lessons are required, they must be completed before booking another test</li>
        <li>The test fee is not refundable and must be paid again for a re-test</li>
      </ul>
    </div>
  </details>
  
<details class="accordion">
    <summary class="accordion-header">
      <h3>Vehicle Requirements</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>Applicants may use one of the following vehicles for the test:</p>
        <ul>
          <li>Driving instructor’s vehicle</li>
          <li>Rental vehicle</li>
          <li>Personal vehicle</li>
          <li>Licensed vehicle registered in their name (with licence markings removed before attending)</li>
        </ul>

      <p>
        Applicants must ensure the vehicle used is appropriately <strong>insured</strong>.
      </p>
    </div>
  </details>
 
  `,

  { buttonLabel: "Apply Driving Standards", formName: "apply_driving_standards" },
  { typeKey: "" },
  { typeKey: "driving_standards_information_provided" },
  {
    type: "Apply",
    keywords: [
      "driving standards test",
      "driving",
      "driver",
      "standards",
      "test",
      "licence",
      "driver test",
      "taxi",
      "licensing",
      "private hire",
      "application",
      "apply driving test",
      "driving assessment",
      "road safety test",
      "drivers licence test",
      "taxi test",
      "drving",
      "standrds",
      "driving tests",
      "taxi driver tests",
      "standards test"
    ],
    categories: ["Business", "Taxi Licensing"],
  },
  { date: "21/09/2026", name: "Andy Walker" }
);

const changeOfNameOrAddress = new ContentBusiness(
  "changeOfNameOrAddress",
  "Change of Name or Address",
  "Details of how taxi drivers inform the council if they change their name or address so that their licensing records can be updated.",
  
  `
  <h3>Overview</h3>
    <p>
      Customers (taxi drivers) must inform the council if they change their name or address so that their licensing records can be updated.
    </p>
    <p>
      The customer must contact the council straight away after changing their name or address.
    </p>
    <p>
      There is <strong>no charge</strong> to update records. There is a charge of <strong>£15</strong> if licence documents need to be reissued.
    </p>

  <h3>How to Notify the Council</h3>
    <p>To update their name or address, the customer must:</p>
        <ul>
            <li>Email the details of the change to <a href="mailto:taxilicensing@sheffield.gov.uk">taxilicensing@sheffield.gov.uk</a></li>
            <li>Provide their <strong>DVLA driving licence</strong> showing the new name or address.</li>
            <li>Complete the online form to request updated documents, and pay the £15 fee.</li> 
        </ul>
    
    <p>
      Further information, and the forms to request updated documentation, can be found here: 
      <a href="https://www.sheffield.gov.uk/licences-permits-registrations/taxi-licensing/taxi-drivers/change-name-or-address" target="_blank" rel="noopener noreferrer">
      Change of name or address | Sheffield City Council</a>
    </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Change%20Taxi%20Name%20or%20Address\`
        "
      >
            Send link to review further information
    </button>

  <h3>Impact on DBS certificates</h3>
    <p>
      If the customer has changed their <strong>name</strong> they must apply for a <strong>new Enhanced Disclosure and Barring Service (DBS) 
      certificate</strong> in their new name.
      <br>This must be completed in time for badge renewal applications and routine DBS checks (every 6 months).
    </p>
    <p>
      If the customer has changed their <strong>address</strong>, the existing DBS certificate remains valid. 
      The customer can update their address in their DBS account. The DBS certificate itself will still show the old address.
    </p>

  <h3>Fees</h3>
    <ul>
        <li>Updating licence <strong>records</strong> is free.</li>
        <li>If updated paper or digital licence documents are required, the cost is <strong>£15</strong>.</li>
    </ul>

  <h3>Additional Notes</h3>
    <ul>
        <li>The same process and fee apply if changes are needed for a taxi vehicle licence.</li>
        <li>Customers should ensure all supporting documents (such as DVLA licence details) are up to date before submitting their request.</li>
        <li>The customer may also need to notify their taxi operator.</li>
        <li>The customer must also notify their private hire operator and pay the required DBS fee of £41.</li>
    </ul>
    
    `,

  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "taxi_change_name_address_information_provided" },
  {
    type: "Report",
    keywords: [
      "change of name",
      "change of address",
      "taxi drivers",
      "taxi licensing",
      "taxi",
      "change",
      "name",
      "address",
      "licence records",
      "update details",
      "driver details",
      "address change",
      "name change",
      "licence reissue",
      "taxi vehicle licence",
      "adress",
      "addres",
      "chagne",
      "chage",
      "updat",
      "licesnce",
      "licence",
      "license",
    ],
    categories: ["Business", "Taxi Licensing"]
  },
  { date: "17/12/2026", name: "Liz Taster" }
);




const dbsChecksTaxiDrivers = new ContentBusiness(
  "dbsChecksTaxiDrivers",
  "DBS Checks for Taxi Drivers",
  "Information and application guidance for taxi drivers requiring DBS checks.",
  `
    <h3>Key Information</h3>
    <p>
      Taxi drivers must have an <strong>Enhanced DBS check with barred list checks</strong>.
    </p>
    <p>
      This is part of the process for applying for a <strong>new taxi driver licence</strong>, 
      and is used to assess if they are a <strong>fit and proper person</strong> to hold a licence.
    </p>
    <p>
      Further details, including how to apply can be found here:
      <a href="https://www.sheffield.gov.uk/licences-permits-registrations/taxi-licensing/taxi-drivers/applying-new-taxi-driver-licence/taxi-0" target="_blank" rel="noopener noreferrer">
      Taxi driver disclosure and barring checks | Sheffield City Council</a>
    </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Taxi%20Driver%20DBS\`
        "
      >
            Send link to review further information
    </button>

    <h3>What Drivers Need to Do</h3>
    <ul>
      <li>Request a DBS application pack from the Taxi Licensing Team.</li>
      <li>Attend Howden House First Point between 10:00am and 4:00pm, Monday to Friday, to have identity documents checked and verified in person by an officer.</li>
      <li>Complete the DBS application process following document verification.</li>
      <li>Pay the <strong>£41 DBS fee</strong>.</li>
    </ul>

    <p>
      After receiving the DBS Certificate, drivers must <strong>send a copy</strong> of the certificate to the Licensing team and sign up to the 
      <strong>DBS Update Service within 30 days</strong>.
    </p>

    <h3>Ongoing Requirements</h3>
      <p>
        DBS checks are reviewed <strong>every 6 months</strong>.
      </p>
      <p>
        Drivers must stay subscribed to the <strong>Update Service</strong> or provide a recent certificate.
      </p>
      <p>
        Failure to do this may result in <strong>licence suspension</strong>.
      </p>

  `,

  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "taxi_driver_new_license_information_provided" },
  {
    type: "Information",
    keywords: [
      "DBS",
      "Disclosure",
      "Barring",
      "Service",
      "taxi",
      "driver",
      "drivers",
      "licence",
      "license",
      "licensing",
      "Enhanced DBS",
      "barred list",
      "check",
      "checks",
      "Update Service",
      "CRB",
      "criminal record",
      "dbs chek",
      "drviver",
    ],
    categories: ["Business", "Taxi Licensing"]
  },
  { date: "21/09/2026", name: "Andy Walker" }
);

const convictionsAndDrivingOffences = new ContentBusiness(
  "convictionsAndDrivingOffences",
  "Driver Convictions and Driving Offences",
  "Information for Sheffield taxi drivers on reporting arrests, charges, or convictions.",
  `
  <h3>Key message</h3>
    <p>
      If you’re a licensed taxi driver in Sheffield, you must tell the council about certain arrests, charges or convictions <strong>within 48 hours</strong>.
    </p>
  
  <h3>How to report</h3>
    <p>
      To report a conviction or offence, customers should email the details to <a href="mailto:taxilicensing@sheffield.gov.uk">taxilicensing@sheffield.gov.uk</a>.
    </p>
    
    <p>
      Further details can be found on the Council's website, here:
      <a href="https://www.sheffield.gov.uk/licences-permits-registrations/taxi-licensing/taxi-drivers/convictions-and-driving-offences" target="_blank" rel="noopener noreferrer">
      Convictions and driving offences | Sheffield City Council</a>
    </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Convictions%20and%20Driving%20Offences\`
        "
      >
            Send link to review further information
    </button>

  <h3>What must be reported</h3>
    <p>This includes serious matters such as:</p>
      <ul>
        <li>sexual offences</li>
        <li>offences involving violence</li>
        <li>offenses involving dishonesty</li>
        <li>using a hand-held mobile phone while driving</li>
        <li>crimes resulting in death</li>
        <li>drug-related offences</li>
        <li>possession of a weapon</li>
        <li>discrimination</li>
        <li>exploitation</li>
      </ul>

  <h3>Why must these be reported?</h3>
    <p>
      The council will review your licence to decide if you are still considered a ‘fit and proper’ person to hold a taxi licence.
    </p>

  <h3>Failure to report</h3>
    <p>
      If you don’t report an arrest or offence, it may be treated as dishonest behaviour and could affect your licence, even if no conviction is made.
    </p>

    `,

  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "vehicle_offence_information_provided" },
  {
    type: "Report",
    keywords: [
      "taxi driver",
      "driving",
      "convictions",
      "driving offences",
      "taxi",
      "report conviction",
      "report arrest",
      "taxi licence rules",
      "mobile phone driving offence",
      "convictions reporting",
      "offence notification taxi",
      "convctions",
      "onvitions",
      "drving",
      "offences",
      "offence",
      "ofence",
      "arrest",
      "liscence",
      "licence",
      "license",
    ],
    categories: ["Business", "Taxi Licensing"]
  },
  { date: "11/06/2026", name: "Liz Taster" }
);

const taxiDriverMedical = new ContentBusiness(
  "taxiDriverMedical",
  "Driver Medical Assessments",
  "Requirements and process for taxi driver medical assessments.",
  `
  <h3>Overview</h3>
    <p>
      Taxi drivers must meet specific medical standards to ensure they are safe to carry passengers and operate a licensed vehicle. 
      As part of applying for a new taxi driver licence in Sheffield, applicants are required to complete a <strong>DVLA Group 2 medical</strong>. 
      This is a higher medical standard to ensure taxi drivers can meet the demands of the role.
    </p>
    <p>
      Further information, including a copy of the documentation needed can be found here: 
      <a href="https://www.sheffield.gov.uk/licences-permits-registrations/taxi-licensing/taxi-drivers/applying-new-taxi-driver-licence/taxi-2"target="_blank" rel="noopener noreferrer">
      Taxi driver medical assessments | Sheffield City Council</a>
    </p>

  <button
            type="button"
            class="dform_widget email-btn dform_widget_type_button"
            aria-label="For further information send link"
            onclick="
                window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
                    KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
                }interactionid=\${KDF.getParams().interactionid}&sel_service=Taxi%20Driver%20Medical%20Assessments\`
            "
        >
            Send link to review further information
        </button>

    <details class="accordion">
      <summary class="accordion-header">
        <h3>What the Medical Assessment Checks</h3>
        <div class="accordion-icon"></div>
      </summary>
      <div class="accordion-content">
      <p>The assessment considers a range of medical conditions and health factors that 
      may affect a person's ability to drive safely, including:</p>
      <ul>
        <li>Eyesight and vision standards</li>
        <li>Neurological conditions</li>
        <li>Epilepsy and seizure-related conditions</li>
        <li>Heart and cardiovascular conditions</li>
        <li>Diabetes</li>
        <li>Mental health conditions</li>
        <li>Alcohol dependency or misuse</li>
        <li>Drug dependency or misuse</li>
        <li>Physical disabilities or mobility issues</li>
        <li>Respiratory conditions</li>
        <li>Sleep disorders, including sleep apnoea</li>
        <li>Any other medical condition that may affect safe driving</li>
      </ul>
      </div>
    </details>
 
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Ongoing Requirements</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Drivers must continue to meet medical standards after they are licensed.
      </p>
    
      <ul>
        <li>Drivers <strong>age 45+</strong> require a medical <strong>every 5 years</strong></li>
        <li>Drivers <strong>age 65+</strong> require a medical <strong>every year</strong></li>
        <li>Extra checks may be required if recommended by a GP</li>
        <li>Drivers must report any health changes to the licensing service by email</li>
      </ul>
    </div>
  </details>
 

  <details class="accordion">
    <summary class="accordion-header">
      <h3>How to Complete the Medical Assessment</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Applicants must obtain a <strong>medical assessment form (medical pack)</strong> from the council.
      </p>
      <p>
        The form must be completed by <strong>the applicant’s own GP</strong>, or a doctor recommended by the licensing authority.
      </p>

      <p>
        Once completed, both the <strong>medical pack</strong> and a <strong>certificate of fitness</strong> must be returned to the 
        licensing service in one of the following ways:
      </p>
        <ul>
          <li>Email (photos of all pages)</li>
          <li>Post</li>
        </ul>
    </div>
  </details>

  <h3>Key information for call centre staff</h3>
    <ul>
      <li>A medical assessment is <strong> mandatory for all new taxi driver licence applications</strong>.</li>
      <li>The assessment must meet <strong>DVLA Group 2 standards</strong>.</li>
      <li>Forms must be completed by an appropriate doctor.</li>
      <li>Completed documents must be returned before the application can proceed.</li>
      <li>Ongoing medical checks are required depending on the driver’s age.</li>
    </ul>

  `,

  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "taxi_driver_new_license_information_provided" },
  {
    type: "Information",
    keywords: [
      "taxi",
      "driver",
      "drivers",
      "licence",
      "licensing",
      "DVLA Group 2",
      "medical",
      "assessment",
      "assessments",
      "check",
      "checks",
      "GP",
      "doctor",
      "medical pack",
      "certificate of fitness",
      "medcial",
      "assesment",
      "lisence",
      "drvier"
    ],
    categories: ["Business", "Taxi Licensing"]
  },
  { date: "17/12/2026", name: "Liz Taster" }
);

const medicalExemptionsTaxi = new ContentBusiness(
  "medicalExemptionsTaxi",
  "Medical Exemptions for Taxi Drivers",
  "Information on medical exemptions for taxi drivers under the Equality Act 2010, including how to apply.",

  `
    <p>
      Taxi drivers are legally required to assist passengers with disabilities, including carrying <strong>assistance dogs</strong> and helping passengers using 
      <strong>wheelchairs</strong>. This duty is set out under the Equality Act 2010.
    </p>
    <p>
      A <strong>medical exemption</strong> may be granted if a driver has a medical condition that <strong>prevents them from carrying out these duties</strong>.
    </p>
    <p>
      Further information and a link to download the form can be found here: 
      <a href="https://www.sheffield.gov.uk/licences-permits-registrations/taxi-licensing/taxi-drivers/medical-exemptions" target="_blank" rel="noopener noreferrer">
      Medical exemptions | Sheffield City Council</a>
    </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Taxi%20Medical%20Exemptions\`
        "
      >
            Send link to review further information
    </button>

  <h3>Types of Medical Exemption</h3>
    <p>There are two types of exemption certificates available:</p>
      <ul>
        <li><strong>Section 166 Exemption Certificate (Wheelchairs)</strong> - applies where a driver’s <strong>physical health makes it impossible or very difficult</strong> to assist passengers in wheelchairs.</li>
        <li><strong>Section 169 Exemption Certificate (Assistance Dogs)</strong> - applies where a driver has a <strong>medical condition caused by being near dogs</strong>.</li>
      </ul>
    
    <p>
      Evidence must confirm that the condition makes it <strong>impossible or very difficult</strong> to carry out these duties.
    </p>

  <h3>What the Exemption Means</h3>
    <p>
      Drivers who are granted an exemption will receive a <strong>certificate</strong>.
    </p>
    <p>
      The certificate must be <strong>displayed in the taxi</strong>, or be <strong>produced on request</strong>.
    </p>
    <p>
      Without a valid exemption certificate, drivers are still required by law to provide assistance.
    </p>

  <h3>How to Apply</h3>
    <ol>
      <li>Dowload a copy of the <strong>Driver Exemption Application Form</strong> from the council website</li>  
      <li>The customer should complete the first section</li>
      <li>The customer must get the second section completed by their GP, or a doctor approved by the council – 
          this provides the <strong> medical evidence</strong> that confirms that you cannot carry passengers with wheelchairs, and/or assistance dogs</li>
      <li>Submit the completed application form by email to <a href="mailto:taxilicensing@sheffield.gov.uk">taxilicensing@sheffield.gov.uk</a></li>
    </ol>

    <p>
      The application will then be reviewed by the Licensing team and a certificate issued if an exemption is granted.
    </p>

  <h3>Key Information for Call Handlers</h3>
    <ul>
      <li>Medical exemptions are <strong>not automatic</strong> and must be approved by the council.</li>
      <li>A <strong>valid certificate must be displayed, or shown</strong> if requested.</li>
      <li>Without an exemption, drivers <strong>must assist wheelchair users and carry assistance dogs</strong> and <strong>must not charge extra</strong> for doing so.</li>
    </ul>
    
    `,

  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "driver_exemption_information_provided" },
  {
    type: "Apply",
    keywords: [
      "medical",
      "exemption",
      "taxi",
      "drivers",
      "wheelchair",
      "assistance dog",
      "guide dog",
      "dog",
      "section 166",
      "section 169",
      "taxi licensing",
      "apply",
      "disability",
      "wheelchair",
      "assistance",
      "certificate",
      "exemptions",
      "medcial",
      "excemption",
      "exemtion"
    ],
    categories: ["Business", "Taxi Licensing"]
  },
  { date: "17/12/2026", name: "Liz Taster" }
);

const orderReplacementTaxiItems = new ContentBusiness(
  "orderReplacementTaxiItems",
  "Order Replacement Taxi Items",
  "Details of how to request replacement taxi licensing items if lost or stolen.",
  `
  <h3>Overview</h3>
    <p>
      Taxi drivers or vehicle licence holders can request replacement taxi licensing items if items have been lost or stolen. 
      The service allows users to order replacements online for a small fee per item.
    </p>
    <p>
      Full details, including a document showing pictures of the different items can be found here:<a href="https://www.sheffield.gov.uk/licences-permits-registrations/taxi-licensing/taxi-drivers/order-replacement-taxi-items" target="_blank" rel="noopener noreferrer">
      Order replacement taxi items | Sheffield City Council</a>
    </p>
    <p>
      Customers must use the document to order items.
      <br>Once in the document, customers need to click on the picture of the item they wish to order and this will redirect them to a payment link to order the item.
    </p>

        <button
          type="button"
          class="dform_widget email-btn dform_widget_type_button"
          aria-label="For further information send link"
          onclick="
            window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
              KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
              }interactionid=\${KDF.getParams().interactionid}&sel_service=Order%20Replacement%20Taxi%20Items\`
           "
         >
             Send link to review further information
        </button>

  <h3>Items Available</h3>

  <h4>Taxi Driver Items</h4>
    <p>The following replacement items can be ordered:</p>
      <ul>
        <li>Internal driver ID – £6</li>
        <li>Internal badge for windscreen – £6</li>
        <li>ID badge (card) – £20</li>
        <li>Paper licence (paper and digital copy issued) – £15</li>
        <li>Lanyard – £2</li>
      </ul>
      <br>

  <h4>Taxi Vehicle Items</h4>
    <p>The following replacement vehicle items are available:</p>
      <ul>
        <li>Licence plate (private hire or hackney carriage) – £25</li>
        <li>Internal blue private hire sticker – £6</li>
        <li>Internal hackney carriage sticker – £6</li>
        <li>External advance booking door sign – £6</li>
        <li>Bracket – £15</li>
        <li>Wallet for private hire sticker – £6</li>
        <li>Paper licence (paper and digital copy issued) – £15</li>
        <li>Private hire advance booking door stickers - £6 for one sticker/£12 for two stickers</li>
      </ul>

  <h3>How to Request</h3>
    <p>
      Orders are made <strong>online</strong> using a form and payment links.
    </p>
    <p>
      Items can either be posted to the applicant, or collected in person. Some larger items are collection only.
    </p>
    <p>
      The council will confirm when items are ready for collection.
    </p>

  `,

  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "order_taxi_replacements_information_provided" },
  {
    type: "Request",
    keywords: [
      "taxi",
      "replacement",
      "items",
      "order",
      "licence",
      "licensing",
      "badge replacement",
      "ID replacement",
      "plate replacement",
      "hackney carriage",
      "private hire",
      "taxi stickers",
      "lost taxi",
      "stolen taxi",
      "replcement",
      "replacment",
    ],
    categories: ["Business", "Taxi Licensing"]
  },
  { date: "17/12/2026", name: "Liz Taster" }
);

const renewHackneyCarriageVehicleLicence = new ContentBusiness(
  "renewHackneyCarriageVehicleLicence",
  "Renew - Hackney Carriage Vehicle Licence",
  "Guidance on renewing a hackney carriage vehicle licence - including requirements, costs, and process details.",

  `
    <h3>Overview</h3>
    <p>
      Customers should renew their hackney carriage vehicle licence <strong>online</strong>. 
      The licence allows a vehicle to continue operating legally as a hackney carriage 
      and is valid for a maximum of 12 months.
    </p>
    <p>
      Renewal should be completed <strong>within the same month the licence is due 
      to expire</strong>. Customers are responsible for checking their licence expiry 
      date and renewing on time.
    </p>
    <p>
      If the customer misses the expiry deadline, they will have <strong>up to one 
      month</strong> to renew it.
    </p>
    <p>
      After that date, the customer will need to apply for a <strong>new hackney carriage 
      vehicle licence</strong>. Any new application will need to meet the current vehicle 
      age specification requirements.
    </p>
    <p>
      If the licence expires, the vehicle <strong>cannot legally be used as a taxi</strong> 
      until renewal is confirmed.
    </p>
    <p>
      <strong>Renewal applications submitted at the last minute, particularly immediately 
      before weekends, bank holidays or other peak periods, may not be processed before 
      the licence expires.</strong>
    </p>

  <h3>Useful Links</h3>
    <p>
      Detailed information about all stages of renewing a hackney carriage vehicle licence can be found here: 
      <a href="https://www.sheffield.gov.uk/licences-permits-registrations/taxi-licensing/private-hire-and-hackney-carriage-vehicles/renewing-hackney-carriage" target="_blank" rel="noopener noreferrer">
      Renewing a hackney carriage vehicle licence | Sheffield City Council</a>
    </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Renewing%20Hackney%20Carriage\`
        "
      >
            Send link to review further information
    </button>

    <p>
      The Hackney Carriage Vehicle Licence Policy, and a link to the online renewal form can be found here: 
      <a href="https://www.sheffield.gov.uk/licences-permits-registrations/taxi-licensing/private-hire-and-hackney-carriage-vehicles/renewing-hackney-carriage/renew-licence" target="_blank" rel="noopener noreferrer">
      Renew your hackney carriage vehicle licence | Sheffield City Council</a>
    </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Renew%20Hackney%20Carriage\`
        "
      >
            Send link to review further information
    </button>

<details class="accordion">
    <summary class="accordion-header">
      <h3>Before Applying</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        The vehicle must pass a <strong>compliance test no more than 4 weeks before renewal</strong>.
      </p>
      <p>
        The council usually sends an email <strong>around 6 weeks before expiry</strong> with compliance test details.
      </p>
    
      <p>If the customer has not received a test appointment, they should contact Taxi Licensing:</p>
        <ul>
          <li>Email: <a href="mailto:taxilicensing@sheffield.gov.uk">taxilicensing@sheffield.gov.uk</a></li>
          <li>Telephone: 0114 273 4264</li>
        </ul>
    </div>
  </details>
 

  <details class="accordion">
    <summary class="accordion-header">
      <h3>Cost</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        The renewal fee is <strong>£212</strong>, payable online at the time of application.
      </p>
    </div>
  </details>
 

<details class="accordion">
    <summary class="accordion-header">
      <h3>How to Apply</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Customers must apply <strong>online</strong>.
      </p>
      <p>
        Payment is made during the application process.
      </p>
    
      <p>Applicants must provide:</p>
        <ul>
          <li>Hackney carriage vehicle registration number</li>
          <li>Hackney carriage vehicle licence number</li>
          <li>Licence expiry date</li>
          <li>Valid vehicle insurance certificate (document upload)</li>
          <li>Vehicle compliance/test certificate (document upload)</li>
        </ul>
    </div>
  </details>
 

<details class="accordion">
    <summary class="accordion-header">
      <h3>After Applying</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Applications are processed within <strong>5 working days</strong> after submission and payment.
      </p>
    
      <p>The customer will receive:</p>
        <ul>
          <li>A <strong>PDF licence by email</strong></li>
          <li>A <strong>paper licence and plate by post</strong></li>
        </ul>
    </div>
  </details>
       
<details class="accordion">
    <summary class="accordion-header">
      <h3>Late Renewals</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
    <p>
      Customers who miss their licence expiry date may have <strong>up to one month</strong> 
      after expiry to renew their licence.
    </p>
    <p>
      After this period, the customer must <strong>apply for a new hackney carriage 
      vehicle licence</strong>, which will need to meet the current vehicle age 
      specification requirements.
    </p>
    <p>
      If the licence has expired, the vehicle <strong>cannot legally be used as a 
      taxi</strong> until renewal is confirmed.
    </p>
    </div>
  </details>
       
  <h3>Important Notes for Call Handling</h3>
    <ul>
      <li>The renewal application should be made as soon as possible after the vehicle passes its compliance test.</li>
      <li>If a vehicle compliance test is in the last week of the final month the licence is valid, 
          the customer will be given the option to collect the licence.</li>
      <li>A valid insurance policy covering use as a taxi must be in place.</li>
      <li>If the licence expires, the vehicle <strong>cannot legally be used as a taxi</strong> 
          until renewal is confirmed.</li>
    </ul>
    
    `,

  { buttonLabel: "Renew Hackney Carriage Licence", formName: "renew_hackney_carriage" },
  { typeKey: "" },
  { typeKey: "renew_hackney_carriage_information_provided" },
  {
    type: "Apply",
    keywords: [
      "hackney carriage vehicle licence",
      "hackney",
      "carriage",
      "taxi",
      "licence",
      "renew",
      "compliance test",
      "renewal",
      "vehicle",
      "license",
      "licensing",
      "licencing",
      "hckney",
      "hackny",
      "carrage",
      "carrige",
      "carridge",
      "carraige",
      "vehcle",
      "renwal",
      "licsense",
      "renw",
      "rnew",
    ],
    categories: ["Business", "Taxi Licensing"]
  },
  { date: "21/09/2026", name: "Andy Walker" }
);

const renewPrivateHireOperatorLicence = new ContentBusiness(
  "renewPrivateHireOperatorLicence",
  "Renew - Private Hire Operator Licence",
  "Details of how to renew a private hire operator licence.",
  `
  
  <h3>Overview</h3>
    <p>
      Customers must renew <strong>before their current licence expires</strong> to continue operating legally. 
      A renewal application should be made <strong>within a month of the current licence expiry date</strong>. 
      A company cannot continue to operate if their operator licence has expired.
    </p>

    <p>
      The renewal process is similar to the original application process and requires the same or similar documentation.
      The operator does not need to complete the long questionnaire needed for a new application.
      As part of the renewal application, the council will assess whether the applicant is a “fit and proper” person to hold the licence, ensuring 
      they are suitable and do not pose a risk to public safety.
    </p>

    <p>
      Full details about the process and requirements can be found here: 
      <a href="https://www.sheffield.gov.uk/licences-permits-registrations/taxi-licensing/private-hire-operator/renewing-private-hire-operator" target="_blank" rel="noopener noreferrer">
      Renewing a private hire operator licence | Sheffield City Council</a> 
    </p>
    
    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Renewing%20Private%20Hire%20Operator\`
        "
      >
            Send link to review further information
    </button>

    <p>
      Customers can download a copy of the form to renew a Private Hire Operator Licence through the Council website here: 
      <a href="https://www.sheffield.gov.uk/licences-permits-registrations/taxi-licensing/private-hire-operator/renewing-private-hire-operator/renew" target="_blank" rel="noopener noreferrer">
      Renew a private hire operator licence | Sheffield City Council</a> 
    </p>
    
    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Renew%20Private%20Hire%20Operator\`
        "
      >
            Send link to review further information
    </button>

  <details class="accordion">
    <summary class="accordion-header">
      <h3>How to Apply</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>Customers need to:</p>
        <ol>
          <li>Download a copy of the <strong>Renewal for a private hire operator licence form</strong> from the Council website</li>
          <li>Complete the form and submit this, along with any supporting documents, by email to <a href="mailto:taxilicensing@sheffield.gov.uk">taxilicensing@sheffield.gov.uk</a></li>
          <li>Ensure all required information is provided, as the council will not process incomplete applications.</li>
        </ol>
    
      <p>
        The application can be dowloaded from council’s website, here: 
        <a href="https://www.sheffield.gov.uk/licences-permits-registrations/taxi-licensing/private-hire-operator/renewing-private-hire-operator/renew" target="_blank" rel="noopener noreferrer">
        Renew a private hire operator licence | Sheffield City Council</a>
      </p>
    
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
            }interactionid=\${KDF.getParams().interactionid}&sel_service=Renew%20Private%20Hire%20Operator\`
          "
        >
            Send link to review further information
      </button>

      <p>As part of the application, the customer will need to provide business and applicant details, including: </p>
        <ul>
          <li>Company and contact information </li>
          <li>Details of directors/partners</li>
          <li>Operating address and trading name</li>
          <li>Number of vehicles to be operated </li>
        </ul>
    </div>
  </details>


  <details class="accordion">
    <summary class="accordion-header">
      <h3>Eligibility Criteria</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Only existing operator's can use the renewal process. If a customer does not have an existing private hire operator licence 
        they should be directed to the information to apply for a <strong>new</strong> private hire operator licence.
      <p>  
    
      <p>When applying, customers must demonstrate that they continue to be suitable to operate a private hire business. This includes:</p>
        <ul>
          <li>Being considered a <strong>fit and proper person</strong> (safe and suitable, with no links to serious criminal activity)</li>
          <li>Declaring any <strong>criminal convictions</strong> for all applicants, directors or partners</li>
          <li>Having the <strong>legal right to work in the UK</strong></li>
          <li>Having appropriate <strong>tax registration</strong> (or being aware of requirements if they do not yet have a tax check code)</li>
          <li>Having appropriate insurance in place</li>
          <li>Having appropriate premises in place</li>
        </ul>
    </div>
  </details>
 

  <details class="accordion">
    <summary class="accordion-header">
      <h3>Supporting Documents Required</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>Applicants must provide the following (where applicable):</p>
        <ul>
          <li><strong>Basic DBS certificate</strong> for all directors (or DBS certificate number)</li>
          <li><strong>Right to work documentation</strong> for all business owners (this may need to be seen in person)</li>
          <li><strong>Tax check information</strong> or a 9-digit tax check code</li>
          <li><strong>Public liability insurance certificate</strong></li>
          <li><strong>Employers’ liability insurance</strong></li>
          <li>Proof of <strong>registration with the Information Commissioner’s Office (ICO)</strong></li>
        </ul>
    
      <p>
        Additional documents may be requested during the process.
      </p>
    </div>
  </details>
 

    <details class="accordion">
    <summary class="accordion-header">
      <h3>Fees</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>The cost of the licence depends on:</p>
        <ul>
          <li>The <strong>duration of the licence</strong> (1 to 5 years)</li>
          <li>The <strong>number of vehicles operated</strong></li>
        </ul>
    
      <p>
        The longer the duration of the licence, and the more vehicles the license is for, the higher the fee.
      </p>
    
      <p> 
        A full breakdown of fees can be found here: 
        <a href="https://www.sheffield.gov.uk/licences-permits-registrations/taxi-licensing/private-hire-operator/renewing-private-hire-operator/renew" target="_blank" rel="noopener noreferrer">
        Renew a private hire operator licence | Sheffield City Council</a> 
      </p>
      <p>
        A full breakdown of current fees can be found on the council website using the link above.
      </p>
      <p>
        The correct fee payment link will be sent to the applicant after the renewal 
        application has been received and the appropriate fee band has been confirmed.
      </p>

      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
            }interactionid=\${KDF.getParams().interactionid}&sel_service=Renew%20Private%20Hire%20Operator\`
          "
        >
              Send link to review further information
      </button>
    </div>
  </details>

  
    <details class="accordion">
    <summary class="accordion-header">
      <h3>Processing the Application</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p> 
        The council will <strong>not process the application until all required documents are received</strong>. 
        Further information or documents may be requested during the assessment.
      </p>
    
      <p>
        The council will assess whether the applicant meets the <strong>fit and proper person standard</strong> before making a decision.
      </p>
    </div>
  </details>
 

  <h3>Key Information for Call Handling</h3>
    <ul>
      <li>Customers must renew <strong>before their current licence expires</strong> - it is illegal to accept bookings without a licence.</li>
      <li>Emphasise the importance of <strong>submitting all documents correctly</strong> to avoid delays.</li>
      <li>Where applying as a company or partnership, <strong>all relevant individuals must meet the requirements</strong> (e.g. DBS and tax checks) </li>
      <li>Remind customers that <strong>additional checks and documents may be required</strong>.</li>
      <li>Advise that fees vary based on <strong>fleet size and licence length</strong>.</li>
    </ul>


  <h3>Related Guidance</h3>
    <p>
      Customers can read the council’s <strong>Private Hire Operator and Vehicle Licence Policy</strong> for full details of requirements and standards. 
    </p>
    <p>
      This can be found here: 
      <a href="https://www.sheffield.gov.uk/sites/default/files/2025-02/private_hire_operator_and_private_hire_vehicle_licence_policy_0_2.pdf" target="_blank" rel="noopener noreferrer">
      Private Hire Operator and Vehicle Licence Policy</a>
    </p>
    
    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Private%20Hire%20Operator%20Policy\`
        "
      >
            Send link to review further information
    </button>
    
    `,

  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "taxi_operator_renew_licence_information_provided" },
  {
    type: "Apply",
    keywords: [
      "private hire operator licence",
      "renew private hire operator",
      "renew",
      "taxi licence",
      "PHO licence",
      "taxi",
      "operator",
      "licence",
      "private hire",
      "operator licence",
      "fleet size",
      "licence fees",
      "private hire operator",
      "ph operator",
      "taxi licensing",
      "renew taxi operator",
      "licence application form taxi",
      "operater",
      "privte",
      "liscence",
      "license",
      "renw",
      "rnew",
    ],
    categories: ["Business", "Taxi Licensing"],
  },
  { date: "17/12/2026", name: "Liz Taster"}
);

const renewPrivateHireVehicleLicence = new ContentBusiness(
  "renewPrivateHireVehicleLicence",
  "Renew - Private Hire Vehicle Licence",
  "Guidance on renewing a private hire vehicle licence - including requirements, costs, and process details.",

  `
  <h3>Overview</h3>
  <p>
    Customers should renew their private hire vehicle licence <strong>online</strong>. 
    The licence allows a vehicle to continue operating legally as a private hire vehicle 
    and is valid for a maximum of 12 months.
  </p>
  <p>
    Renewal should be completed <strong>within the same month the licence is due to 
    expire</strong>. Customers are responsible for checking their licence expiry date 
    and renewing on time.
  </p>
  <p>
    If the customer misses the expiry deadline, they will have <strong>up to one 
    month</strong> to renew it.
  </p>
  <p>
    After that date, the customer will need to apply for a <strong>new private hire 
    vehicle licence</strong>, which will need to meet the current vehicle age specification 
    requirements.
  </p>
  <p>
    If the licence expires, the vehicle <strong>cannot legally be used as a taxi</strong> 
    until renewal is confirmed.
  </p>
  <p>
    <strong>Renewal applications submitted at the last minute, particularly immediately 
    before weekends, bank holidays or other peak periods, may not be processed before the 
    licence expires.</strong>
  </p>

  <h3>Useful Links</h3>
    <p>
      Detailed information about all stages of renewing a private hire vehicle licence can be found here: 
      <a href="https://www.sheffield.gov.uk/licences-permits-registrations/taxi-licensing/private-hire-and-hackney-carriage-vehicles/renewing-private-hire" target="_blank" rel="noopener noreferrer">
      Renewing a private hire vehicle licence | Sheffield City Council</a>
    </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Renewing%20Private%20Hire\`
        "
      >
            Send link to review further information
    </button>

    <p>
      A link to the online renewal form can be found here: 
      <a href="https://www.sheffield.gov.uk/licences-permits-registrations/taxi-licensing/private-hire-and-hackney-carriage-vehicles/renewing-private-hire/renew-licence" target="_blank" rel="noopener noreferrer">
      Renew a private hire vehicle licence | Sheffield City Council</a>
    </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Renew%20Private%20Hire\`
        "
      >
            Send link to review further information
    </button>


  <details class="accordion">
    <summary class="accordion-header">
      <h3>Before Applying</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        The vehicle must pass a <strong>compliance test no more than 4 weeks before renewal</strong>.
      </p>
    
      <p>
        The council usually sends an email <strong>around 6 weeks before expiry</strong> with compliance test details.
      </p>
    
      <p>If the customer has not received a test appointment, they should contact Taxi Licensing:</p>
        <ul>
          <li>Email: <a href="mailto:taxilicensing@sheffield.gov.uk">taxilicensing@sheffield.gov.uk</a></li>
          <li>Telephone: 0114 273 4264</li>
        </ul>
    </div>
  </details>
      
    
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Cost</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        The renewal fee is <strong>£212</strong>, payable online at the time of application.
      </p>
    </div>
  </details>
 

  <details class="accordion">
    <summary class="accordion-header">
      <h3>How to Apply</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Customers must apply <strong>online</strong>.
      </p>
    
      <p>
        Payment is made during the application process.
      </p>
    
      <p>Applicants must provide:</p>
        <ul>
          <li>Private hire vehicle registration number</li>
          <li>Private hire vehicle licence number</li>
          <li>Licence expiry date</li>
          <li>Valid vehicle insurance certificate (document upload)</li>
          <li>Vehicle compliance/test certificate (document upload)</li>
        </ul>
    </div>
  </details>
 

  <details class="accordion">
    <summary class="accordion-header">
      <h3>After Applying</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Applications are processed within <strong>5 working days</strong> after submission and payment.
      </p>
    
      <p>The customer will receive:</p>
        <ul>
          <li>A <strong>PDF licence by email</strong></li>
          <li>A <strong>paper licence and plate by post</strong></li>
        </ul>
    </div>
  </details>
 

  <details class="accordion">
    <summary class="accordion-header">
      <h3>Late Renewals</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Customers who miss their licence expiry date may have <strong>up to one month</strong>
        after expiry to renew their licence.
      </p>

      <p>
        After this period, the customer must <strong>apply for a new private hire vehicle licence</strong>,
        which will need to meet the current vehicle age specification requirements.
      </p>

      <p>
        If the licence has expired, the vehicle <strong>cannot legally be used as a taxi</strong>
        until renewal is confirmed.
      </p>
    </div>
  </details>
 

  <h3>Important Notes for Call Handling</h3>
    <ul>
      <li>The renewal application should be made as soon as possible after the vehicle passes its compliance test.</li>
      <li>If a vehicle compliance test is in the last week of the final month the licence is valid, 
          the customer will be given the option to collect the licence.</li>
      <li>A valid insurance policy covering use as a taxi must be in place.</li>
      <li>If the licence expires, the vehicle <strong>cannot legally be used for hire and reward</strong> 
          until renewal is confirmed.</li>
    </ul>
    
    `,

  { buttonLabel: "Renew Private Hire Licence", formName: "renew_private_hire" },
  { typeKey: "" },
  { typeKey: "renew_private_hire_information_provided" },
  {
    type: "Apply",
    keywords: [
      "private hire vehicle licence",
      "private hire",
      "taxi",
      "licence",
      "renew",
      "private",
      "hire",
      "compliance test",
      "renewal",
      "vehicle",
      "license",
      "licensing",
      "licencing",
      "privte",
      "vehcle",
      "renwal",
      "licsense",
      "renw",
      "rnew",
    ],
    categories: ["Business", "Taxi Licensing"]
  },
  { date: "21/09/2026", name: "Andy Walker" }
);

const renewTaxiDriverLicence = new ContentBusiness(
  "renewTaxiDriverLicence",
  "Renew - Taxi Driver Licence",
  "Guidance on how to renew a taxi driver licence, including requirements, costs, and process details.",
  `
<h3>Overview</h3>
  <p>
    Customers should renew their taxi driver licence online. Applications are assessed to confirm the driver is still a “fit and proper” person to hold a licence.
  </p>
  <p>
    Drivers can make their renewal application <strong>up to 2 months before the expiry 
    date</strong>. However, the Licensing Service will normally issue the renewed licence 
    within the month before the existing licence is due to expire.
  </p>
  <p>
    If the licence has expired, the driver <strong>must not drive a licensed vehicle</strong> until renewal is confirmed.
  </p>

  <p>
    Detailed information about all stages of renewing a taxi driver licence can be found here:
    <a href="https://www.sheffield.gov.uk/licences-permits-registrations/taxi-licensing/taxi-drivers/renewing-taxi-driver-licence" target="_blank" rel="noopener noreferrer">
    Renewing a taxi driver licence | Sheffield City Council</a>
  </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Renewing%20Taxi%20Driver\`
        "
      >
            Send link to review further information
    </button>

  <p>
    A link to the licensing policy and the online form that needs to be completed can be found here:
    <a href="https://www.sheffield.gov.uk/licences-permits-registrations/taxi-licensing/taxi-drivers/renewing-taxi-driver-licence/renew-taxi" target="_blank" rel="noopener noreferrer">
    Renew a taxi driver licence | Sheffield City Council</a>
  </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Renew%20Taxi%20Driver\`
        "
      >
            Send link to review further information
    </button>
  
<h3>How to Apply</h3>
  <p>
    Applications are completed using the council’s <strong>online renewal form</strong>. Customers have to submit all relevant documents as part of 
    the application (details below).
  </p>
  <p>
    Payment is made during the application process.
  </p>
  
  <p>
    After submission, and during the month leading up to the badge expiry date, the 
    council will review the application.
  </p>
  <ul>
    <li>The driver should receive an email from Taxi Plus requesting consent for their DVLA 
    driving licence to be checked.</li>
    <li>The council may request further information if required.</li>
    <li>The council may contact the driver if any information or documents are missing from 
    the application.</li>
    <li>Once all checks have been completed, the renewal application will be determined.</li>
  </ul>

<details class="accordion">
  <summary class="accordion-header">
    <h3>Information and Documents Required</h3>
    <div class="accordion-icon"></div>
  </summary>
  <div class="accordion-content">
    <p>Applicants must provide:</p>
      <ul>
        <li>Current taxi licence number</li>
        <li>Licence expiry date (must be within 2 months of renewal)</li>
        <li>DVLA driving licence number</li>
        <li>HMRC tax check code (9 digits)</li>
        <li>DBS certificate number or DBS online service details (dated within the same month as licence expiry)</li>
        <li>Medical assessment certificate (if required based on age or medical condition)</li>
        <li>Updated passport-style photograph</li>
        <li>Right to work documentation (if applicable)</li>
      </ul>
  </div>
</details>

<details class="accordion">
  <summary class="accordion-header">
    <h3>Costs</h3>
    <div class="accordion-icon"></div>
  </summary>
  <div class="accordion-content">
    <p>The fee depends on the duration of the chosen. Licences can be granted for 1, 2 or 3 years:</p>
      <ul>
        <li>1 year: £223</li>
        <li>2 years: £245</li>
        <li>3 years: £268</li>
      </ul>
  
    <p>
      Once an online application is completed, the customer will receive a separate email with a link to pay.
    </p>
  </div>
</details>

<details class="accordion">
  <summary class="accordion-header">
    <h3>Late Renewals</h3>
    <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <ul>
        <li>A <strong>grace period of up to 1 month</strong> may be allowed after expiry where customers can still use the renewal process.</li>
        <li>Individuals that make an application for a licence between <strong>1 month and 12 months</strong> since the expiry of their last licence will be considered a new applicant, but will not be required to undertake further training, examinations or tests if these have already been completed.</li>
        <li>Individuals that make an application for a licence after a period of <strong>more than 12 months</strong> since the expiry of their last licence will be classed as a new applicant. They will not be required to undertake the Certificate in the Introduction to the Role of the Professional Taxi and Private Hire Driver, but will be required to undertake all other tests, examinations and training appropriate for new drivers.</li>
        <li>If the licence has expired, the driver <strong>must not drive a licensed vehicle</strong> until renewal is confirmed.</li>
      </ul>
    </div>
</details>

<h3>Important Notes for Call Handling</h3>
  <ul>
    <li>Drivers must <strong>stop working immediately if their licence expires</strong> until renewal is confirmed.</li>
    <li>Renewal applications submitted at the last minute, particularly immediately before weekends, bank holidays or other peak periods, may not be processed prior to the licence expiring.</li>
    <li>Payment <strong>does not guarantee automatic renewal</strong> — applications must be approved first.</li>
    <li>If the renewal window is missed by more than 1 month, direct the customer to <strong>apply for a new licence</strong> instead.</li>
    <li>Customers should ensure all required information is ready before starting the online application to avoid delays.</li>
    <li>It is the driver’s responsibility to renew on time, although reminder emails are usually sent.</li>
  </ul>

  `,

  { buttonLabel: "Renew Taxi Driver Licence", formName: "taxi_driver_renewal" },
  { typeKey: "" },
  { typeKey: "taxi_driver_renewal_information_provided" },
  {
    type: "Apply",
    keywords: [
      "taxi driver licence",
      "taxi licence renewal",
      "renew taxi licence",
      "driver licence renewal",
      "renew",
      "taxi",
      "driver",
      "licence",
      "renewal",
      "permit renewal",
      "cab",
      "hackney carriage",
      "private hire",
      "driver licence",
      "liscence",
      "license",
      "renwal",
      "licsense",
      "hckney",
      "hackny",
    ],
    categories: ["Business", "Taxi Licensing"]
  },
  { date: "21/09/2026", name: "Andy Walker" }
);

const reportTaxiAccident = new ContentBusiness(
  "reportTaxiAccident",
  "Reporting Taxi Accidents",
  "Guidance on reporting taxi accidents, required actions, and compliance with licensing requirements.",
  `
  <h3>Overview</h3>
    <p>
      If a taxi has been involved in an accident, this <strong>must be reported within 72 hours</strong>.
    </p>
    <p>
      Any damage to the vehicle, including <strong>vandalism</strong>, must also be reported to the Licensing Service.
    </p>
    <p>
      This applies to both <strong>private hire vehicles</strong> and <strong>hackney carriage vehicles</strong> 
      licensed by Sheffield City Council.
    </p>
    <p>
      Drivers must complete and submit the <strong>Vehicle Accident Report Form</strong>, then await vehicle inspection and Licensing 
      instructions before returning to work. This ensures compliance with taxi licensing requirements and maintains passenger safety.
    </p>
    
    <p>
      Further details, and a a copy of the form to download, can be found here: 
      <a href="https://www.sheffield.gov.uk/licences-permits-registrations/taxi-licensing/private-hire-and-hackney-carriage-vehicles/road"target="_blank" rel="noopener noreferrer">
      Road traffic accident or damage | Sheffield City Council</a>
    </p>
    
    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Taxi%20Traffic%20Accident\`
        "
      >
            Send link to review further information
    </button>

    <details class="accordion">
    <summary class="accordion-header">
      <h3>How and What to Report</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Drivers (or vehicle proprietors) must download and complete a <strong>Vehicle Accident Report Form</strong> from the Council website, available here:
        <a href="https://www.sheffield.gov.uk/licences-permits-registrations/taxi-licensing/private-hire-and-hackney-carriage-vehicles/road"target="_blank" rel="noopener noreferrer">
      Road traffic accident or damage | Sheffield City Council</a>.
      </p>
      <p>
        Once completed the form should be submitted by email to <a href="mailto:taxilicensing@sheffield.gov.uk">taxilicensing@sheffield.gov.uk</a>
      </p>
      <p>
        Details provided must be <strong>accurate and complete</strong>.
      </p>
      <p>
        To help the Licensing Service evaluate the extent of the damage and determine whether an inspection is required, photographs of the vehicle should also be provided and attached to the report.
      </p>
    
      <p>They must provide full details of the accident and damage to the vehicle, including any damage that affects:</p>
        <ul>
          <li>Safety</li>
          <li>Performance</li>
          <li>Appearance</li>
        </ul>
    
      <p>
        This information allows the Licensing Service to understand what happened and assess the condition of the vehicle.
      </p>
    </div>
  </details>


<details class="accordion">
    <summary class="accordion-header">
      <h3>After the Report is Submitted</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        The Licensing Service will review the information and photographs provided to determine whether a vehicle inspection is required.
      </p>
      <p>
        If an inspection is required, the Licensing Service will contact the vehicle proprietor to arrange a suitable date and time for the vehicle to be inspected at the <strong>Licensing Service, Staniforth Road Depot</strong>.
      </p>
      <p>
        The inspection will determine whether the vehicle remains suitable to carry passengers for hire or reward.
      </p>
      <p>
        If the vehicle is <strong>not fit for use</strong>, the vehicle licence will be <strong>suspended</strong>. 
        This means the vehicle cannot be used until repairs are completed, and the vehicle <strong>passes a compliance test</strong> 
        at the Council’s testing station.
      </p>
      <p>
        Where a vehicle is badly damaged and cannot be driven, the driver will be asked to return the vehicle 
        licence plate rather than being issued with a suspension.
      </p>
    </div>
  </details>

    <details class="accordion">
    <summary class="accordion-header">
      <h3>After the Repairs are Completed</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Once the vehicle has been repaired, the driver is responsible for <strong>contacting the Licensing Service</strong>, 
        who will arrange a <strong>compliance test</strong> before the vehicle can return to service.
      </p>
    </div>
  </details>

  <h3>Key Messages for Call Handling</h3>
    <ul>
      <li>Report any accident, damage or vandalism <strong>within 72 hours</strong></li>
      <li>Complete the <strong>Accident Damage Report form</strong> online</li>
      <li>Provide photographs showing the damage to the vehicle</li>
      <li>Ensure all information provided is accurate and complete</li>
      <li>Do not use the vehicle if it may be unsafe</li>
      <li>Follow Licensing Service instructions before returning the vehicle to service</li>
    </ul>
    
    `,

  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "vehicle_accident_information_provided" },
  {
    type: "Report",
    keywords: [
      "report",
      "reporting",
      "taxi accident",
      "taxi",
      "accident",
      "damage",
      "private hire",
      "hackney carriage",
      "vehicle",
      "road traffic",
      "traffic",
      "crash",
      "collision",
      "colision",
      "collission",
      "incident",
      "incidents",
      "incedent",
      "accidnet",
      "acident",
      "vehcle",
      "hackny",
      "hakney",
      "carrage",
      "carridge",
      "carrige",
    ],
    categories: ["Business", "Taxi Licensing"]
  },
  { date: "17/12/2026", name: "Liz Taster" }
);

const surrenderLicence = new ContentBusiness(
  "surrenderLicence",
  "Surrender a Vehicle Licence",
  "What to do if you decide to stop using your vehicle as a licenced vehicle.",
  `
  <p>
    Vehicle proprietors may wish to de-licence their vehicle and surrender the licence plate. To do this, the current vehicle proprietor must complete the online surrender form.
  </p>
  <p>
    The form requires details of the vehicle registration number and licence plate number.
  </p>
  <p>
    Licensing will confirm by email once the surrender has been processed.
  </p>
  <p>
    For <strong>private hire</strong> vehicles, customers need to click on <strong>Surrender your vehicle licence</strong> at this link:
    <a href="https://www.sheffield.gov.uk/licences-permits-registrations/taxi-licensing/private-hire-and-hackney-carriage-vehicles/surrender"target="_blank" rel="noopener noreferrer">
    Surrender a private hire vehicle licence | Sheffield City Council</a></p>
  </p>
    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Surrender%20Private%20Hire\`
        "
      >
            Send link to review further information
    </button>

  <p>
    For <strong>hackney carriage</strong> vehicles, customers need to click on <strong>Surrender your vehicle licence</strong> at this link:
    <a href="https://www.sheffield.gov.uk/licences-permits-registrations/taxi-licensing/private-hire-and-hackney-carriage-vehicles/Surrender-vehicle-licence"target="_blank" rel="noopener noreferrer">
    Surrender a hackney carriage vehicle licence | Sheffield City Council</a></p>
  </p>
    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Surrender%20Hackney%20Carriage\`
        "
      >
            Send link to review further information
    </button>
    <p>
      Where possible, the customer should return their licence plate to the Licensing Team.
    </p>

  <h3>Re-licencing a vehicle</h3>
    <p>
      If the customer wants to licence their vehicle again, they need to apply for a new licence.<br>
      This means the customer must go through the new application process again.
    </p>

    `,

    { buttonLabel: "Surrender Licence Plate", formName: "surrender_license_plate"},
    { typeKey: "" },
    { typeKey: "surrender_license_plate_information_provided"},
    {
      type: "Report",
      keywords: [
        "taxi",
        "licence",
        "license",
        "surrender",
        "surender",
        "surrendar",
        "de-licence",
        "delicence",
        "de-license",
        "delicense",
        "vehicle",
        "vehcle",
        "private hire",
        "hackney",
        "carriage",
        "hckney",
        "hackny",
      ],
      categories: ["Business", "Taxi Licensing"],
    },
    { date: "21/09/2026", name: "Andy Walker"} 
  );

const taxiComplaints = new ContentBusiness(
  "taxiComplaints",
  "Taxi Complaint Process",
  "Details of how to report issues with taxi drivers, vehicles, or operators licensed in Sheffield.",
  `
  <h3>Overview</h3>
    <p>
      Customers can report <strong>complaints about taxi drivers</strong>, vehicles, or operators licensed in Sheffield. 
      The council is responsible for investigating these complaints and may take enforcement action where necessary.
    </p>
    <p>
      In order for the Licensing Service to investigate a complaint, enough information must be provided to identify the driver and vehicle involved. This may include vehicle details, driver details, or information contained within a booking record.
    </p>
    <p>
      Sheffield City Council can only investigate matters involving drivers and vehicles licensed by Sheffield City Council. If the complaint relates to a driver or vehicle licensed by another licensing authority, the council will be unable to take further action and the complainant should contact the relevant licensing authority responsible for investigating the matter.
    </p>    
    <p>
      Complaints are currently submitted by email using a form available here: 
      <a href="https://www.sheffield.gov.uk/licences-permits-registrations/taxi-licensing/passenger-information/complain-about-taxi-or-driver" target="_blank" rel="noopener noreferrer">
      Complain about a taxi or driver | Sheffield City Council</a>
    </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Taxi%20Complaint\`
        "
      >
            Send link to review further information
    </button>

    <p>
      <strong>In emergencies, residents should call 999.</strong>
    </p>

  <h3>What Can Be Reported</h3>
    <p>Complaints may include issues such as:</p>
      <ul>
        <li>Poor customer service</li>
        <li>Poor or unsafe driving standards</li>
        <li>Overcharging</li>
        <li>Refusal to take a passenger</li>
        <li>Vehicle defects</li>
        <li>Failure to display driver or vehicle identification</li>
        <li>Unnecessarily long routes</li>
        <li>Illegal plying for hire</li>
        <li>Issues with operators</li>
        <li>Equality concerns (e.g. refusal of wheelchair users or guide dogs)</li>
        <li>Breaches of licence conditions</li>
      </ul>

  <h3>How to Report</h3>
    <p>
      Customers should complete a <strong>taxi incident/complaint form</strong>, providing as much detail as possible to support the investigation.
    </p>
    <p>
      This form is available from the council website, here: 
      <a href="https://www.sheffield.gov.uk/licences-permits-registrations/taxi-licensing/passenger-information/complain-about-taxi-or-driver" target="_blank" rel="noopener noreferrer">
      Complain about a taxi or driver | Sheffield City Council</a>
    </p>
    <p>
      Submit the form and any supporting information (such as evidence) to the taxi licensing service <strong>via email</strong> at 
      <a href="mailto:taxilicensing@sheffield.gov.uk">taxilicensing@sheffield.gov.uk</a>.
    </p>

  <h3>Investigation and Outcomes</h3>
    <p>The council investigates complaints relating to taxi drivers, vehicles, and operators. They may:</p>
      <ul>
        <li>Offer advice</li>
        <li>Issue warnings</li>
        <li>Suspend or revoke licences</li>
        <li>Prosecute where appropriate</li>
      </ul>

  <h3>Important Considerations</h3>
    <ul>
      <li>If prosecution is pursued, the complainant may need to attend a council committee or magistrates’ court as a witness.</li>
      <li>Criminal matters (such as assault, theft, or dangerous driving) must be reported to the police first, then to the licensing service.</li>
      <li>In emergencies, residents should call 999.</li>
    </ul>
    
    `,

  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "taxi_driver_licensing_information_provided" },
  {
    type: "Report",
    keywords: [
      "taxi",
      "complaint",
      "report",
      "issue",
      "driver",
      "vehicle",
      "taxi operator",
      "overcharging",
      "unsafe driving",
      "refusal passenger",
      "complaints",
      "cab",
      "hackney carriage",
      "private hire",
      "complant",
      "compaint",
      "lisencing"
    ],
    categories: ["Business", "Taxi Licensing"]
  },
  { date: "17/12/2026", name: "Liz Taster" }
);

const transferLicence = new ContentBusiness(
  "transferLicence",
  "Transfer a Vehicle Licence",
  "Guidance on the process to transfer a vehicle licence",
  `
    <h3>Overview</h3>
      <p>
        If you transfer your vehicle licence to another person or company, <strong>you must contact us within 14 days</strong>.<br> 
        It is an offence if you fail to notify us that your vehicle licence has been transferred to another person or company.<br>
      </p>
      <p>
        Only the previous vehicle owner can request to transfer a vehicle licence.<br>
        The customer must complete the online form to request to transfer a vehicle licence.<br> 
        The same form can be used for both private hire and hackney carriage vehicles.<br>
      </p>

    <h3>How to Transfer a Vehicle Licence</h3>
      <p>
        The previous licence holder must complete the online form to request to transfer a vehicle licence. 
        The form is within Big Change, and a link to log in can be found here:
        <a href="https://www.sheffield.gov.uk/licences-permits-registrations/taxi-licensing/private-hire-and-hackney-carriage-vehicles/transfer" target="_blank" rel="noopener noreferrer">
        Transfer a vehicle licence | Sheffield City Council</a>
      </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Transfer%20Vehicle%20Licence\`
        "
      >
            Send link to review further information
    </button>

      <p>
        The customer will need to tell us the following things:
      </p>
        <ul>
          <li>details of the vehicle licence</li>
          <li>details of the person, business or partnership </li>
          <li>details of the person, business or partnership the licence is being transferred to</li>
          <li>where this is a parnership, details of all partners need to be submitted</li>
        </ul>
        <p>
          The information provided will be used to contact the proposed new licence holder(s) to complete a declaration form.
        </p>
        <p>
          Consent to the transfer is required from both the current licence holder and the proposed new licence holder.
        </p>
        <p>
          The proposed new vehicle proprietor will also be required to provide supporting documentation, including:
        </p>
        <ul>
          <li>A copy of a valid vehicle insurance certificate</li>
          <li>A Basic DBS certificate, or</li>
          <li>Confirmation that they are subscribed to the DBS Update Service</li>
        </ul>

    <h3>Cost</h3>
      <p>
        The fee to transfer a taxi licence is <strong>£33</strong>. The fee is payable by the previous licence holder.
      </p>

    `,

    { buttonLabel: "", formName: ""},
    { typeKey: "" },
    { typeKey: "transfer_vehicle_license_information_provided"},
    {
      type: "Request",
      keywords: [
        "transfer",
        "vehicle",
        "licence",
        "tranfer",
        "trasnfer",
        "vehcle",
        "license",
        "taxi",        
      ],
      categories: ["Business", "Taxi Licensing"],
    },
    { date: "17/12/2026", name: "Liz Taster" } 
  );

const taxiAdvertisingConsent = new ContentBusiness(
  "taxiAdvertisingConsent",
  "Taxi Advertising Consent",
  "Details of how to apply for consent to display advertising on private hire and hackney carriage vehicles.",
  `
  <h3>Overview</h3>
    <p>
      Advertising consent is required <strong>before</strong> any advert is added to a licensed taxi vehicle, and customers must apply 
      to the licensing service with full details of their proposal.
    </p>
    <p>
      All content must meet strict standards, and approval must be granted before any advertising is displayed on a 
      licensed vehicle.
    </p>
    <p>
      This applies to both private hire vehicles and hackney carriage (taxi) vehicles.
    </p>
    
    <p>Full details and a copy of the form to download and complete can be found here:</p>
      <ul>
        <li>For <strong>private hire</strong> vehicles: 
            <a href="https://www.sheffield.gov.uk/licences-permits-registrations/taxi-licensing/private-hire-and-hackney-carriage-vehicles/private-0" target="_blank" rel="noopener noreferrer">
            Private hire advertising consent | Sheffield City Council</a></li>
      </ul>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Private%20Hire%20Advertising%20Consent\`
        "
      >
            Send link to review further information
    </button>

      <ul>
        <li>For <strong>hackney carriage</strong> vehicles: 
            <a href="https://www.sheffield.gov.uk/licences-permits-registrations/taxi-licensing/private-hire-and-hackney-carriage-vehicles/hackney-0" target="_blank" rel="noopener noreferrer">
            Hackney carriage advertising consent | Sheffield City Council</a></li>
      </ul>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Hackney%20Carriage%20Advertising%20Consent\`
        "
      >
            Send link to review further information
    </button>    

  <details class="accordion">
    <summary class="accordion-header">
      <h3>Restrictions on Advertising Content</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>All advertisements are checked for suitability. The council <strong>will not approve adverts</strong> that:</p>
        <ul>
          <li>Promote smoking, tobacco, or vaping</li>
          <li>Promote alcohol or gambling</li>
          <li>Are sexual, religious, or political in nature</li>
          <li>Are likely to cause offence to members of the public</li>
        </ul>
    </div>
  </details>
    

  <details class="accordion">
    <summary class="accordion-header">
      <h3>Where Advertising Can Be Displayed</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>Advertising may be placed:</p>
      <ul>
        <li>On the rear window - using contra vision or similar material</li>
        <li>As half or full vehicle livery* – this must not distract from required signage</li>
        <li>On a digital screen</li>
        <li>As illuminated exterior media</li>
        <li>As a rear door sign (<em>private hire vehicles only</em>)</li>
        <li>As a door sign (<em>hackney carriage only</em>)</li>
        <li>On tip seats (<em>hackney carriage only</em>)</li>
      </ul>
    
      <p>
        <em>* If a vehicle is fully wrapped (full livery) the DVLA V5C logbook must be updated, and vehicle colour must be recorded as “full livery”.</em>
      </p>
      <p>
      Advertisements <strong>must not</strong> cover any required notices, signs, or licence plates and must not negatively affect the safety or appearance of the vehicle.
      </p>
      <p>
        If the council determines that advertising is unsafe or in poor condition, the vehicle licence may be suspended until the issue is resolved.
      </p>
    </div>
  </details>
 

  <details class="accordion">
    <summary class="accordion-header">
      <h3>Fees</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <ul>
        <li>Advertising consent application - £15</li>
        <li>Full livery advertising application - £55</li>
      </ul>
    </div>
  </details>
    

  <details class="accordion">
    <summary class="accordion-header">
      <h3>Key Requirements and How to Apply</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Customers need to download and complete the application form avaiable online (see links above).
      </p>
      <p>
        Once completed the form should be submitted by email to <a href="mailto:taxilicensing@sheffield.gov.uk">taxilicensing@sheffield.gov.uk</a>
      </p>
      <p>
        The application must be submitted by the <strong>vehicle owner</strong>.
      </p>
      <p>
        <strong>Full details</strong> of the proposed advertisement must be provided as part of the application.
      </p>
    
      <p>A <strong>contract for the advertisement</strong> must be included with the application. The contract must:</p>
        <ul>
          <li>State the vehicle details</li>
          <li>Include the end date of the contract</li>
          <li>Confirm the advertisement will be removed at the end of the contract period</li>
        </ul>
    
      <p>
        The customer <strong>must wait for approval</strong> before adding the advertisement to the vehicle.
      </p>
    </div>
  </details>
 

  <h3>Key Advice for Call Handling</h3>
    <ul>
      <li>Customers must not apply or display advertising before receiving approval.</li>
      <li>Remind customers that not all advert types are allowed.</li>
      <li>Check whether the enquiry relates to a <strong>private hire vehicle</strong> or a <strong>hackney carriage</strong>, 
          as permitted advertising locations differ.</li>
      <li>If customers ask about costs, confirm the standard fee of £15, or £55 if full livery.</li>
    </ul>

  `,

  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "vehicle_advert_information_provided" },
  {
    type: "Request",
    keywords: [
      "taxi advertising consent",
      "advert",
      "advertising",
      "taxi",
      "consent",
      "approval",
      "vehicle",
      "hackney carriage",
      "private hire",
      "taxi livery",
      "livery",
      "adverts",
      "application",
      "apply",
      "contra vision",
      "taxi ad",
      "vehcle",
      "advertisng",
      "advertisin",
      "addvertising",
      "hackney cab",
      "ads",
      "taxi marketing"
    ],
    categories: ["Business", "Taxi Licensing"]
  },
  { date: "17/12/2026", name: "Liz Taster" }
);


const taxiVehicleInspections = new ContentBusiness(
  "taxiVehicleInspections",
  "Vehicle Inspections and Testing",
  "Details of vehicle inspections and testing are required to ensure that all private hire and hackney carriage vehicles are safe to operate.",
  
  `
  <h3>Overview</h3>
    <p>
      Vehicle inspections and testing are required to ensure that all private hire and hackney carriage vehicles are safe to operate. 
      Vehicles are checked regularly because of the high mileage and workload associated with taxi use. The frequency of testing depends on the age of the vehicle.
    </p>
    <p>
      All vehicles must pass a <strong>compliance test at the council’s testing station</strong> before a licence can be issued.
    </p>
    <p>
      Further details about vehicle testing can be found here: 
        <a href="https://www.sheffield.gov.uk/licences-permits-registrations/taxi-licensing/private-hire-and-hackney-carriage-vehicles/vehicle" target="_blank" rel="noopener noreferrer">
        Vehicle inspections and testing | Sheffield City Council</a>
    </p>
  
    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Vehicle%20Inspections%20and%20Testing\`
        "
      >
            Send link to review further information
    </button>

    <p>
      A copy of the Vehicle Testing Customer Charter can be found here: 
      <a href="https://www.sheffield.gov.uk/taxi-licensing/private-hire-and-hackney-carriage-vehicles/private-hire-vehicle-licence/inspections-and-testing/vehicle-testing-customer-charter" target="_blank" rel="noopener noreferrer">
      Vehicle testing customer charter | Sheffield City Council</a>
    </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Vehicle%20Testing%20Customer%20Charter\`
        "
      >
            Send link to review further information
    </button>


  <details class="accordion">
    <summary class="accordion-header">
      <h3>New Vehicle Applications</h3>
      <div class="accordion-icon"></div>
    </summary>
    
    <div class="accordion-content">

      <p>
        For new vehicle applications the vehicle must pass a <strong>compliance test before a licence can be issued</strong>.
      </p>
      <p>
        This applies even if the vehicle would not normally require an MOT (for example, if it is less than 3 years old).
      </p>
      
      <p><strong>Before receiving a test appointment</strong>, the applicant must submit either:</p>
        <ul>
          <li>A new private hire vehicle licence application, or</li>
          <li>A new hackney carriage vehicle licence application</li>
        </ul>
     
      <p><strong>After passing the test</strong> the vehicle must be licensed within:</p>
        <ul>
          <li><strong>10 days</strong> for private hire vehicles</li>
          <li><strong>14 days</strong> for hackney carriage vehicles</li>
        </ul>

    </div>
  </details>


  <details class="accordion">
    <summary class="accordion-header">
      <h3>Vehicles That Are Already Licensed</h3>
      <div class="accordion-icon"></div>
    </summary>
    
    <div class="accordion-content">

      <p>
        For existing licensed vehicles a <strong>compliance test is required before renewal</strong>, and no more than <strong>4 weeks before the licence expiry date</strong>.
      </p>
      <p>
        The council will usually contact the licence holder <strong>around 6 weeks in advance</strong> with a test date and time.
      </p>
      <p>
        It is the vehicle proprietor’s responsibility to ensure the vehicle is licensed on time and to contact Taxi Licensing if they do not receive a test appointment.
      </p>

    <h4>Test frequency</h4>
      <p>
        The number of required tests depends on the <strong>age and type of vehicle</strong>. Vehicle age is based on <strong>the V5C registration document.</strong>
      </p>
      
      <p><em><strong>Private hire vehicles</strong></em></p>
        <ul>
          <li>Under 5 years old: <strong>every 12 months</strong></li>
          <li>Over 6 years old: <strong>every 6 months</strong></li>
        </ul>

      <p><em><strong>Hackney carriage vehicles</strong></em></p>
        <ul>
        <li>Under 9 years old: <strong>every 12 months</strong></li>
        <li>Over 9 years old: <strong>every 6 months</strong></li>
        </ul>

    </div>
  </details>


  <details class="accordion">

    <summary class="accordion-header">
      <h3>Test Appointments</h3>
      <div class="accordion-icon"></div>
    </summary>
    
    <div class="accordion-content">
  
      <h4>Receiving a test date</h4>
        <ul>
          <li>Test appointments are usually issued automatically in advance.</li>
          <li>If no appointment is received, drivers must contact Taxi Licensing to arrange one.</li>
        </ul>

      <h4>Changing a test date</h4>
        <ul>
          <li>Drivers must give <strong>at least 24 hours’ notice</strong> to change an appointment.</li>
          <li>If insufficient notice is given a <strong>missed test fee</strong> must be paid before rebooking</li>
        </ul>

      <h4>Attending the test</h4>
        <ul>
          <li>The vehicle must be presented for testing at the scheduled time.</li>
          <li>If the driver cannot attend the appointment, they may be required to return their vehicle licence plate for safekeeping</li>
        </ul>

    </div>

  </details>

  <h3>Key points for call handling</h3>
  <ul>
    <li>All licensed vehicles must pass a <strong>compliance test</strong> before being licensed or renewed.</li>
    <li>Testing frequency depends on the <strong>age and type of vehicle</strong>.</li>
    <li>Drivers are responsible for:</li>
      <ul>
        <li>Attending test appointments</li>
        <li>Meeting licensing deadlines</li>
        <li>Rearranging appointments with sufficient notice</li>
      </ul>
    <li>Failure to attend or rebook correctly may result in <strong>fees or delays to licensing</strong>.</li>
  </ul>
  
  `,

  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "vehicle_compliance_checks_information_provided" },
  {
    type: "Information",
    keywords: [
      "vehicle",
      "inspections",
      "statutory",
      "compliance",
      "checks",
      "test",
      "inspection",
      "taxi",
      "drivers",
      "private hire",
      "hackney carriage",
      "testing",
      "appointments",
      "licence",
      "license",
      "licensing",
      "inspectiontest",
      "vehcle",
      "inspecion",
      "compliance tes",
      "complience",
      "statuatory",
      "statutry",
      "inspction",
      "inspecton",
      "tsting",
      "testin",
      "testig",
    
    ],
    categories: ["Business", "Taxi Licensing"]
  },
  { date: "19/06/2026", name: "Liz Taster" }
);



  const taxiLicensing = new MenuBusiness(
  "taxiLicensing",
  "Taxi Licensing",
  "Information regarding taxi licensing",
  [
    applyHackneyCarriageVehicleLicence,
    applyKnowledgeTest,
    applyPrivateHireOperatorLicence,
    applyPrivateHireVehicleLicence,
    applyTaxiDriverLicence,
    drivingStandardsTestGuide,
    changeOfNameOrAddress,
    dbsChecksTaxiDrivers,
    convictionsAndDrivingOffences,
    taxiDriverMedical,
    medicalExemptionsTaxi,
    orderReplacementTaxiItems,
    renewHackneyCarriageVehicleLicence,
    renewPrivateHireOperatorLicence,
    renewPrivateHireVehicleLicence,
    renewTaxiDriverLicence,
    reportTaxiAccident,
    surrenderLicence,
    taxiAdvertisingConsent,
    taxiComplaints,
    transferLicence,
    taxiVehicleInspections
  ]
);



//#endregion Taxi Licensing


//#region General Licensing

const animalWelfareLicences = new ContentBusiness(
  "animalWelfareLicences",
  "Animal Welfare Licences",
  "Information about animal welfare licensing requirements, applications, inspections, licence ratings, fees and relevant guidance.",
  `
    <p>
      Residents and businesses can apply for animal welfare licences through Sheffield City Council. 
      These licences cover specific activities involving the keeping of certain animals.
    </p>

    <p>
      Full details and forms to apply for the various licence types can be found here: 
      <a href="https://www.sheffield.gov.uk/licences-permits-registrations/animal-welfare-licencing/animal-welfare-licences" target="_blank" rel="noopener noreferrer">
      Animal welfare licences | Sheffield City Council</a>.
    </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Animal%20Welfare%20Licences\`
        "
      >
            Send link to review further information
    </button>
    
    <p>
      Customers should be advised to look through the information on the website in detail, 
      along with the information available through the links provided in the <strong>New licensing requirements</strong> section.
    </p>
 
    <details class="accordion">
    <summary class="accordion-header">
      <h3>Activities Requiring an Animal Welfare Licence</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        A licence is required where one of the below activities is carried out as a business in Sheffield, where a profit or fee is involved:
      </p>
        <ul>
          <li>provision of boarding for dogs in kennels</li>
          <li>provision of boarding for cats in a cattery</li>
          <li>provision of home boarding for dogs</li>
          <li>provision of day care for dogs</li>
          <li>breeding of dogs</li>
          <li>hiring out of horses or donkeys etc for riding</li>
          <li>keeping or training animals for exhibition</li>
          <li>selling animals as pets</li>
        </ul>
    </div>
  </details>

  <details class="accordion">
    <summary class="accordion-header">
      <h3>Licence Types</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Five different licence types can be applied for:
      </p>
        <ul>
          <li>Animal boarding establishment licence</li>
          <li>Dog breeding licence</li>
          <li>Performing animals registration certificate</li>
          <li>Pet shop licence</li>
          <li>Riding establishment licence</li>
        </ul>
      <p>
        Links to the application forms for each licence type are available on the website       
        <a href="https://www.sheffield.gov.uk/licences-permits-registrations/animal-welfare-licencing/animal-welfare-licences" target="_blank" rel="noopener noreferrer">
        Animal welfare licences | Sheffield City Council</a>.
      </p>
	
    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Animal%20Welfare%20Licences\`
        "
      >
            Send link to review further information
    </button>

      </p>
    </div>
  </details>

  <details class="accordion">
    <summary class="accordion-header">
      <h3>Fees</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        The regulations allow us to charge a fee to the applicant to cover ‘reasonable anticipated costs’. 
        This includes costs for processing applications, issuing licences, inspecting premises, and enforcement.
      </p>
      <p>
        Licence fees vary depending on the type of licence required. Check the current fees when applying.
      <p>
      <p>
        Full details of costs can be found on the website
        <a href="https://www.sheffield.gov.uk/licences-permits-registrations/animal-welfare-licencing/animal-welfare-licences" target="_blank" rel="noopener noreferrer">
        Animal welfare licences | Sheffield City Council</a>.
      </p>
	
    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Animal%20Welfare%20Licences\`
        "
      >
            Send link to review further information
    </button>

    </div>
  </details>

  <details class="accordion">
    <summary class="accordion-header">
      <h3>Applying for a Licence</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Application forms for each type of licence can be found at 
        <a href="https://www.sheffield.gov.uk/licences-permits-registrations/animal-welfare-licencing/animal-welfare-licences" target="_blank" rel="noopener noreferrer">
        Animal welfare licences | Sheffield City Council</a>.
      </p>
      <p>
        Completed application forms should be submitted by email to <a href="mailto:licensingservice@sheffield.gov.uk">licensingservice@sheffield.gov.uk</a>
      </p>
      <p>
        After an application is submitted, the Environmental Protection Service will arrange an inspection of the premises to check that the relevant 
        licence conditions and animal welfare standards are met.
      </p>
      <p>
        Most licensed premises receive a star rating from 1 to 5 following inspection. 
        The rating reflects welfare standards and risk and may affect the length of the licence and how frequently inspections are carried out.
      </p>
      <p>
        Operating without the required licence or failing to meet licence conditions may result in enforcement action.
      </p>
      <p>
        <strong>Apply for an animal welfare licence:</strong><br>
        <a href="https://www.sheffield.gov.uk/licences-permits-registrations/animal-welfare-licencing/animal-welfare-licences" target="_blank" rel="noopener noreferrer">
          Animal Welfare Licences | Sheffield City Council
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Animal%20Welfare%20Licences\`
        "
      >
        Send link to review further information
      </button>
    </div>
  </details>

    <details class="accordion">
    <summary class="accordion-header">
      <h3>Further Guidance</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        You should review the licensing guidance and regulations before applying to ensure your business can meet the required standards.
      </p>
      <p>
        <strong>Animal activities licensing guidance:</strong><br>
        <a href="https://www.gov.uk/government/publications/animal-activities-licensing-guidance-for-local-authorities" target="_blank" rel="noopener noreferrer">
          Animal Activities Licensing Guidance | GOV.UK
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Animal%20activities%20licensing\`
        "
      >
        Send link to review further information
      </button>

      <p>
        <strong>Animal Welfare Regulations:</strong><br>
        <a href="https://www.legislation.gov.uk/ukdsi/2018/9780111165485" target="_blank" rel="noopener noreferrer">
          Animal Welfare Regulations | Legislation.gov.uk
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Animal%20Welfare%20Regulations\`
        "
      >
        Send link to review further information
      </button>
    </div>
  </details>

  <h3>Key Information</h3>
  <ul>
    <li>Five different types of animal welfare licences are available - customers should complete the relevant application form for their business activity</li>
    <li>Both the business activity and premises must meet the relevant animal welfare standards</li>
    <li>An inspection will be arranged after an application is submitted</li>
    <li>Fees vary depending on the type and scale of the activity</li>
    <li>Operating without the required licence may result in enforcement action</li>
  </ul>
 
  `,
 
  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "animal_welfare_licence_information_provided" },
  {
    type: "Information",
    keywords: [
      "animal",
      "animals",
      "welfare",
      "licence",
      "licences",
      "pet",
      "pets",
      "shop",
      "shops",
      "kennel",
      "kennels",
      "cattery",
      "breeding",
      "selling",
      "hiring",
      "day care",
      "exhibition",
      "horse",
      "riding",
      "dog",
      "dogs",
      "cat",
      "cats",
      "boarding",
      "inspection",
      "rating",
      "regulation",
      "regulations",
      "anmal",
      "animl",
      "welfair",
      "wellfare",
      "welfar",
      "catery",
      "kenel",
      "bording",
      "ehibition",
      "inspction",
      "license",
      "licenses",
    ],
    categories: ["Business", "General Licensing"]
  },
  { date: "07/10/2026", name: "Liz Taster" }
);


const applyForAClubPremisesCertificate = new ContentBusiness(
  "applyForAClubPremisesCertificate",
  "Apply for a Club Premises Certificate",
  "Information about applying for a club premises certificate, including eligibility, permitted activities, fees, application requirements and advertising.",
  `
  <p>
    A club premises certificate allows a qualifying voluntary or social club to supply alcohol and provide regulated entertainment for its members and their guests.
  </p>

  <details class="accordion">
    <summary class="accordion-header">
      <h3>What the Certificate Allows</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        A qualifying club can use the certificate to:
      </p>
      <ul>
        <li>Supply alcohol to club members</li>
        <li>Sell alcohol to guests of members for consumption at the premises</li>
        <li>Provide regulated entertainment for members and their guests</li>
      </ul>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Who Can Apply</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        The club must be established and operated in good faith and normally have at least <strong>25 members</strong>.
      </p>
      <p>
        There must usually be at least two days between a person applying or being nominated for membership and receiving membership privileges.
      </p>
      <p>
        Additional conditions apply where alcohol is supplied. Relevant miners' welfare institutes, registered societies and friendly societies may also qualify.
      </p>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Fees</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
      Fees apply and vary depending on the type of licence required.
      </p>
      <p>
        An annual fee must also be paid on the anniversary of the date the certificate was granted.
      </p>
      <p>
        Current annual fees and payment links are available on the Council webpage.
      </p>
            <p>
        <strong>Full eligibility, premises plan, advertising and fee requirements:</strong><br>
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/apply-club-premises-certificate" target="_blank" rel="noopener noreferrer">
          Apply for a Club Premises Certificate | Sheffield City Council
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Apply%20club%20premises%20certificate\`
        "
      >
        Send link to review further information
      </button>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>What You Need to Provide</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        The application must include:
      </p>
      <ul>
        <li>A completed application form</li>
        <li>A declaration confirming that the club is a qualifying club</li>
        <li>A plan of the premises</li>
        <li>A copy of the club rules</li>
        <li>The relevant application fee</li>
        <li>Evidence that the application has been advertised correctly</li>
        <li>Confirmation that responsible authorities have received the application, unless applying online</li>
      </ul>
      <p>
        The premises plan should normally be drawn to a scale of <strong>1:100</strong> and show the layout, entrances, exits, escape routes, areas used for licensable activities and relevant safety facilities.
      </p>
      <p>
        <strong>Full eligibility, premises plan, advertising and fee requirements:</strong><br>
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/apply-club-premises-certificate" target="_blank" rel="noopener noreferrer">
          Apply for a Club Premises Certificate | Sheffield City Council
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Apply%20club%20premises%20certificate\`
        "
      >
        Send link to review further information
      </button>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Advertising the Application</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        The application must be advertised:
      </p>
      <ul>
        <li>In a local newspaper within 10 working days of applying</li>
        <li>By displaying a notice at the premises for at least 28 consecutive days</li>
      </ul>
      <p>
        The premises notice must be A4 or larger, pale blue and printed clearly in black text using a font size of at least 16.
      </p>
      <p>
        Full advertising requirements are available on the Council webpage.
      </p>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Apply Online</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Use this service to submit a new application for a club premises certificate.
      </p>
      <p>
        <strong>Apply for a club premises certificate:</strong><br>
        <a href="https://www.gov.uk/apply-for-a-licence/club-licensing/sheffield/apply-1" target="_blank" rel="noopener noreferrer">
          Apply for a Club Premises Certificate | GOV.UK
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Apply%20club%20premises%20certificate%20online\`
        "
      >
        Send link to review further information
      </button>

      <p>
        A separate declaration must also be completed to confirm that the club meets the qualifying conditions.
      </p>
      <p>
        <strong>Complete the qualifying club declaration:</strong><br>
        <a href="https://www.gov.uk/apply-for-a-licence/club-licensing/sheffield/apply-2" target="_blank" rel="noopener noreferrer">
          Complete the Club Premises Declaration | GOV.UK
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Complete%20club%20premises%20declaration\`
        "
      >
        Send link to review further information
      </button>
    </div>
  </details>

  <h3>Key Information for Call Centre Staff</h3>
  <ul>
    <li>The certificate is for qualifying <strong>voluntary or social clubs</strong> supplying alcohol or entertainment to members and guests.</li>
    <li>The club must normally have at least <strong>25 members</strong>.</li>
    <li>The application requires a premises plan, club rules, correct fee and evidence of advertising.</li>
    <li>Both the certificate application and the separate <strong>qualifying club declaration</strong> must be completed.</li>
  </ul>
  `,
  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "club_premises_certificate_information_provided" },
  {
    type: "Application",
    keywords: [
      "club premises certificate",
      "apply for club premises certificate",
      "qualifying club",
      "voluntary club",
      "social club",
      "club alcohol licence",
      "regulated entertainment",
      "club members",
      "club premises declaration",
      "club premises fees",
      "premises plan",
      "club premises certficate"
    ],
    categories: ["Licences and Permits", "Alcohol Licensing"]
  },
  { date: "10/09/2026", name: "Andy Walker" }
);


const changeAClubPremisesCertificate = new ContentBusiness(
  "changeAClubPremisesCertificate",
  "Change a Club Premises Certificate",
  "Information about changing a club premises certificate, including permitted changes, fees, application requirements, advertising and consultation.",
  `
  <p>
    You must apply to change a club premises certificate if the club wants to alter the licensed activities, operating hours, conditions or layout of the premises.
  </p>

  <details class="accordion">
    <summary class="accordion-header">
      <h3>Changes You Can Make</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        You can apply to change:
      </p>
      <ul>
        <li>The hours of a licensable activity</li>
        <li>The licensable activities provided</li>
        <li>Conditions attached to the certificate</li>
        <li>The layout shown on the premises plan</li>
      </ul>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Minor Variations</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        A minor variation may be available for small changes that do not negatively affect the licensing objectives.
      </p>
      <p>
        This process is normally quicker and costs less than a full variation.
      </p>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Who Can Apply</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        The application must be made on behalf of the club. An authorised agent or solicitor may sign the application for the club.
      </p>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Fees</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
    <p>
      The application fee depends on the premises' rateable value. Details of the 
      current fees can be found on the Sheffield City Council website.
    </p>
         <p>
        <strong>Full application, premises plan and fees can be found here:</strong><br>
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/change-club-premises-certificate" target="_blank" rel="noopener noreferrer">
          Change a Club Premises Certificate | Sheffield City Council
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Change%20club%20premises%20certificate\`
        "
      >
        Send link to review further information
      </button>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>What You Need to Provide</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        The application must include:
      </p>
      <ul>
        <li>A completed variation application</li>
        <li>A new premises plan if the layout is changing</li>
        <li>The original club premises certificate and summary, or an explanation if these cannot be provided</li>
        <li>Evidence that the application has been advertised correctly</li>
        <li>Confirmation that responsible authorities have received the application, unless applying online</li>
      </ul>
      <p>
        The premises plan should normally be drawn to a scale of <strong>1:100</strong> and show the relevant layout, entrances, exits, escape routes, activity areas and safety facilities.
      </p>
      <p>
        <strong>Full application, premises plan and advertising requirements:</strong><br>
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/change-club-premises-certificate" target="_blank" rel="noopener noreferrer">
          Change a Club Premises Certificate | Sheffield City Council
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Change%20club%20premises%20certificate\`
        "
      >
        Send link to review further information
      </button>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Advertising the Application</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        The application must be advertised:
      </p>
      <ul>
        <li>In a local newspaper within 10 working days of applying</li>
        <li>By displaying a notice at the premises for at least 28 consecutive days</li>
      </ul>
      <p>
        The premises notice must be A4 or larger, pale blue and printed clearly in black text using a font size of at least 16.
      </p>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>What Happens Next</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        A <strong>28-day consultation period</strong> begins the day after the application is received.
      </p>
      <ul>
        <li>If no relevant representations are received, the variation will normally be granted</li>
        <li>If relevant representations are received, a public hearing will be required</li>
        <li>The hearing will normally take place within <strong>20 working days</strong> after the consultation closes</li>
      </ul>
      <p>
        Tacit consent applies if the applicant has not received a decision by the end of the 28-day period.
      </p>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Apply Online</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Use this online service to apply to change an existing club premises certificate.
      </p>
      <p>
        <strong>Apply to change a club premises certificate:</strong><br>
        <a href="https://www.gov.uk/apply-for-a-licence/club-licensing/sheffield/change-1" target="_blank" rel="noopener noreferrer">
          Apply Online | GOV.UK
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Apply%20change%20club%20premises%20certificate\`
        "
      >
        Send link to review further information
      </button>
    </div>
  </details>

  <h3>Key Information for Call Centre Staff</h3>
  <ul>
    <li>The application must be made <strong>on behalf of the club</strong>.</li>
    <li>Fees depend on the premises' <strong>rateable value</strong>.</li>
    <li>A new premises plan is required if the layout is changing.</li>
    <li>The application must be advertised and is subject to a <strong>28-day consultation period</strong>.</li>
  </ul>
  `,
  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "club_premises_certificate_information_provided" },
  {
    type: "Application",
    keywords: [
      "change a club premises certificate",
      "club premises certificate variation",
      "change club licence",
      "club licensing hours",
      "club licensable activities",
      "club licence conditions",
      "club premises layout",
      "club premises plan",
      "club certificate fees",
      "club premises consultation",
      "minor variation",
      "club premises certficate"
    ],
    categories: ["Licences and Permits", "Alcohol Licensing"]
  },
  { date: "10/09/2026", name: "Andy Walker" }
);


const changeAPremisesLicence = new ContentBusiness(
  "changeAPremisesLicence",
  "Change a Premises Licence",
  "Information about changing licensed activities, operating hours, conditions or the layout shown on a premises licence.",
  `
  <p>
    You must apply to change a premises licence if the licensed activities, operating hours, conditions or layout of the premises are changing.
  </p>

  <details class="accordion">
    <summary class="accordion-header">
      <h3>Changes You Can Make</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>You can apply to:</p>
      <ul>
        <li>Change the hours of a licensable activity</li>
        <li>Add or remove licensable activities</li>
        <li>Add, remove or amend licence conditions</li>
        <li>Change the layout shown on the premises plan</li>
      </ul>
      <p>You cannot use this process to:</p>
      <ul>
        <li>Extend a time-limited licence</li>
        <li>Move the licence to another premises</li>
        <li>Change the Designated Premises Supervisor</li>
      </ul>
      <p>
        Contact the Council for advice if you need to make one of these changes.
      </p>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Minor Variations</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        A minor variation may be suitable if the proposed change will not adversely affect the licensing objectives.
      </p>
      <p>
        This process is normally quicker and costs less than a full variation. The Council will decide whether the proposed change can be treated as a minor variation.
      </p>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Who Can Apply</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>An application can be made by:</p>
      <ul>
        <li>The premises licence holder</li>
        <li>An authorised agent</li>
        <li>A solicitor acting for the licence holder</li>
      </ul>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Fees</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        The application fee is based on the premises' rateable value.
      </p>
      <p>Additional charges may apply where:</p>
      <ul>
        <li>The premises mainly sells alcohol</li>
        <li>The premises can accommodate more than 5,000 people</li>
      </ul>
      <p>
        Detailed fee information is available on the Council webpage: 
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/change-premises-licence" target="_blank" rel="noopener noreferrer">
          Change a Premises Licence | Sheffield City Council
        </a>
      </p>
            <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Change%20a%20premises%20licence\`
        "
      >
        Send link to review further information
      </button>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>What You Need to Provide</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>You will normally need to provide:</p>
      <ul>
        <li>A completed variation application</li>
        <li>The relevant application fee</li>
        <li>A new premises plan if the layout is changing</li>
        <li>The original premises licence and summary, or an explanation if these cannot be provided</li>
        <li>Evidence that the application has been advertised correctly</li>
        <li>Confirmation that responsible authorities have received the application, unless applying online</li>
      </ul>
      <p>
        <strong>Application requirements and guidance:</strong><br>
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/change-premises-licence" target="_blank" rel="noopener noreferrer">
          Change a Premises Licence | Sheffield City Council
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Change%20a%20premises%20licence\`
        "
      >
        Send link to review further information
      </button>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>What Happens Next</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        A <strong>28-day consultation period</strong> begins the day after the application is received.
      </p>
      <ul>
        <li>If no relevant representations are received, the variation may be granted</li>
        <li>If relevant representations are received, a Licensing Committee hearing will be arranged</li>
        <li>A hearing will normally take place within <strong>20 working days</strong> after the consultation period ends</li>
      </ul>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Apply Online</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        You can apply online to change a premises licence.
      </p>
      <p>
        <strong>Apply to change a premises licence:</strong><br>
        <a href="https://www.gov.uk/apply-for-a-licence/premises-licence/sheffield/change-1" target="_blank" rel="noopener noreferrer">
          Apply Online | GOV.UK
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Apply%20change%20premises%20licence\`
        "
      >
        Send link to review further information
      </button>
    </div>
  </details>

  <h3>Key Information for Call Centre Staff</h3>
  <ul>
    <li>A variation is required to change <strong>licensed activities, operating hours, conditions or the premises layout</strong>.</li>
    <li>A minor variation may be suitable for changes that do not adversely affect the <strong>licensing objectives</strong>.</li>
    <li>Application fees are based on the premises' <strong>rateable value</strong>.</li>
    <li>A full variation normally has a <strong>28-day consultation period</strong>.</li>
  </ul>
  `,
  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "premises_licence_information_provided" },
  {
    type: "Application",
    keywords: [
      "change a premises licence",
      "premises licence variation",
      "minor variation",
      "change licensed hours",
      "licensable activities",
      "licence conditions",
      "premises layout",
      "premises plan",
      "licensing consultation",
      "Licensing Committee",
      "variation application",
      "premises lisence"
    ],
    categories: ["Licences, Permits and Registrations", "Alcohol Licensing"]
  },
  { date: "09/09/2026", name: "Andy Walker" }
);


const changeClubDetailsOrRules = new ContentBusiness(
  "changeClubDetailsOrRules",
  "Change Club Details or Rules",
  "Information about notifying the Council of changes to a club's name, registered address or club rules.",
  `
  <p>
    A club premises certificate must accurately reflect the club's current name, registered address and rules. The club secretary is responsible for notifying the Council when any of these details change.
  </p>
  <p>
    The notification must be made within <strong>28 days</strong> of the change.
  </p>

  <details class="accordion">
    <summary class="accordion-header">
      <h3>Changes That Must Be Reported</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        The Council must be notified if the club changes:
      </p>
      <ul>
        <li>Its name</li>
        <li>Its registered address</li>
        <li>Its club rules</li>
      </ul>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Cost and Requirements</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        A fee is charged for this application. Please check the Sheffield City Council 
        website for details of the current fee.
      </p>
      <p>
        The notification must include:
      </p>
      <ul>
        <li>Details of the change</li>
        <li>The club premises certificate, or an explanation if it cannot be provided</li>
        <li>The correct fee</li>
        <li>A copy of the amended club rules, where applicable</li>
      </ul>
      <p>
        <strong>Full requirements and guidance:</strong><br>
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/change-rules-club-premises-certificate" target="_blank" rel="noopener noreferrer">
          Change Details or Club Rules for a Club Premises Certificate | Sheffield City Council
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Change%20details%20or%20club%20rules\`
        "
      >
        Send link to review further information
      </button>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>What Happens Next</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        The change takes effect immediately if the required documents and fee are provided.
      </p>
      <p>
        The Council aims to update the certificate within <strong>14 days</strong>.
      </p>
      <p>
        Tacit consent applies if the club has not received a response by the end of the 14-day period.
      </p>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Notify the Council Online</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Use this service to notify the Council about a change to the club's name, registered address or rules.
      </p>
      <p>
        <strong>Notify the Council online:</strong><br>
        <a href="https://www.gov.uk/apply-for-a-licence/club-licensing/sheffield/change-2" target="_blank" rel="noopener noreferrer">
          Notify the Council of Changes to Club Details or Rules | GOV.UK
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Notify%20changes%20to%20club%20rules\`
        "
      >
        Send link to review further information
      </button>
    </div>
  </details>

  <h3>Key Information for Call Centre Staff</h3>
  <ul>
    <li>The notification must be made by the <strong>club secretary within 28 days</strong>.</li>
    <li>A fee is charged for this application. Please check the Sheffield City Council website for details of the current fee.</li>
    <li>The notification must include the certificate and details of the change.</li>
    <li>The change takes effect immediately if the notification is complete.</li>
  </ul>
  `,
  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "club_premises_certificate_information_provided" },
  {
    type: "Application",
    keywords: [
      "change club details",
      "change club rules",
      "club premises certificate",
      "change club name",
      "change club address",
      "registered club address",
      "amend club rules",
      "club secretary",
      "notify club changes",
      "update club premises certificate",
      "club certificate fee",
      "change club detials"
    ],
    categories: ["Licences and Permits", "Club Premises Certificates"]
  },
  { date: "10/09/2026", name: "Andy Walker" }
);


const changeDesignatedPremisesSupervisor = new ContentBusiness(
  "changeDesignatedPremisesSupervisor",
  "Change the Designated Premises Supervisor",
  "Information about changing the Designated Premises Supervisor, removing yourself as a DPS and the separate process for community premises.",
  `
  <p>
    The Designated Premises Supervisor (DPS) is responsible for authorising alcohol sales at licensed premises and must hold a personal licence.
  </p>
  <p>
    You must apply to change the DPS named on a premises licence. The proposed DPS must consent to the appointment, and the Council and South Yorkshire Police must be notified.
  </p>

  <details class="accordion">
    <summary class="accordion-header">
      <h3>Who Can Apply</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        The application can be made by:
      </p>
      <ul>
        <li>The premises licence holder</li>
        <li>An authorised agent</li>
        <li>A solicitor acting for the licence holder</li>
      </ul>
      <p>
        Community premises may be able to apply to operate without a DPS.
      </p>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Cost and Application Requirements</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
    <p>
      A fee is payable to change the DPS. For details of the current fee, please visit 
      the Sheffield City Council website. There is no fee to consent to become a DPS or 
      to ask to be removed from a licence.
    </p>
      <p>
        The application must include:
      </p>
      <ul>
        <li>A completed application form</li>
        <li>Written consent from the proposed DPS</li>
        <li>The original premises licence and summary, or an explanation if these cannot be provided</li>
        <li>Confirmation that South Yorkshire Police has received the application</li>
        <li>Confirmation that the existing DPS has been notified</li>
      </ul>
      <p>
        Application fees are generally non-refundable.
      </p>
      <p>
        <strong>Full application requirements and guidance:</strong><br>
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/designated-premises-supervisor" target="_blank" rel="noopener noreferrer">
          Change the Designated Premises Supervisor | Sheffield City Council
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Change%20Designated%20Premises%20Supervisor\`
        "
      >
        Send link to review further information
      </button>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>What Happens Next</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        South Yorkshire Police has <strong>14 days</strong> to consider the application.
      </p>
      <ul>
        <li>The new DPS can take immediate interim effect if this is requested on the application</li>
        <li>If there is no objection, the application will be granted</li>
        <li>If an objection is received, a Licensing Committee hearing will be arranged</li>
      </ul>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Apply to Change the DPS</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Use this service if you are the premises licence holder, an authorised agent or a solicitor and want to appoint a new DPS.
      </p>
      <p>
        <strong>Apply to change the DPS:</strong><br>
        <a href="https://www.gov.uk/apply-for-a-licence/premises-licence/sheffield/change-2" target="_blank" rel="noopener noreferrer">
          Apply to Change the Designated Premises Supervisor | GOV.UK
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Apply%20to%20change%20the%20DPS\`
        "
      >
        Send link to review further information
      </button>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Removing Yourself as a DPS</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        A DPS who has left or is leaving the premises must notify both the Council and the premises licence holder as soon as possible.
      </p>
      <p>
        Use this service if you are the current DPS and want your name removed from the premises licence.
      </p>
      <p>
        <strong>Apply to be removed as the DPS:</strong><br>
        <a href="https://www.gov.uk/apply-for-a-licence/premises-licence/sheffield/change-10" target="_blank" rel="noopener noreferrer">
          Apply to Be Removed as the Designated Premises Supervisor | GOV.UK
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Apply%20remove%20as%20the%20DPS\`
        "
      >
        Send link to review further information
      </button>

      <p>
        Alcohol cannot legally be sold after the DPS has been removed unless:
      </p>
      <ul>
        <li>A new DPS has been named on the licence</li>
        <li>The premises has permission to operate without a DPS</li>
      </ul>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Community Premises</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Community premises, such as community halls, may be able to transfer responsibility for alcohol sales from an individual DPS to a management committee or board.
      </p>
      <p>
        This is a separate application process.
      </p>
      <p>
        <strong>Community premises application guidance:</strong><br>
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/remove-designated-premises-supervisor-community-premises" target="_blank" rel="noopener noreferrer">
          Remove the DPS Requirement from Community Premises | Sheffield City Council
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Remove%20DPS%20community%20premises\`
        "
      >
        Send link to review further information
      </button>
    </div>
  </details>

  <h3>Key Information for Call Centre Staff</h3>
  <ul>
    <li>The proposed DPS must hold a <strong>personal licence</strong> and consent to the appointment.</li>
    <li>If a DPS leaves, alcohol cannot be sold until a replacement is named unless the premises can operate without one.</li>
    <li>Community premises must use the <strong>separate application process</strong> to remove the DPS requirement.</li>
  </ul>
  `,
  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "premises_licence_information_provided" },
  {
    type: "Application",
    keywords: [
      "Designated Premises Supervisor",
      "DPS",
      "change the DPS",
      "change designated premises supervisor",
      "appoint a new DPS",
      "remove yourself as DPS",
      "DPS consent",
      "personal licence holder",
      "premises licence",
      "community premises DPS",
      "alcohol sales",
      "designated premises superviser"
    ],
    categories: ["Licences and Permits", "Alcohol Licensing"]
  },
  { date: "09/09/2026", name: "Andy Walker" }
);


const chaperoneLicences = new ContentBusiness(
  "chaperoneLicences",
  "Chaperone Licences",
  "Details of how to apply for or renew a chaperone licence.",
  `
    <p>
      A chaperone licence allows an approved adult to supervise children who take part in entertainment activities.
    </p>
    <p>
      Approved chaperones help safeguard children who are taking part in licensed performances and activities. 
      Chaperone licences are issued as part of the council's child licensing responsibilities.
    </p>

    <p>
      Further details of what a chaperone does, details of how to apply for or renew a chaperone licence, and relevant application forms can be found here:
      <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/child-licensing/chaperone-licence" target="_blank" rel="noopener noreferrer">
      Apply for or renew a chaperone licence | Sheffield City Council</a>
    </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Apply%20for%20a%20Chaperone%20Licence\`
        "
      >
            Send link to review further information
    </button>
 

    <details class="accordion">
    <summary class="accordion-header">
      <h3>Applying for a New Chaperone Licence</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>To become a licensed chaperone the customer must:</p>
        <ul>
          <li>submit an application</li>
          <li>provide two references</li>
          <li>complete the Council's online Chaperone training module</li>
          <li>attend a short information interview</li>
          <li>undergo an enhanced DBS check</li>
        </ul>
      <p>
        Further details and the application form can be found here:
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/child-licensing/chaperone-licence" target="_blank" rel="noopener noreferrer">
        Apply for or renew a chaperone licence | Sheffield City Council</a>
      </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Apply%20for%20a%20Chaperone%20Licence\`
        "
      >
            Send link to review further information
    </button>

    </div>
  </details>


      <details class="accordion">
    <summary class="accordion-header">
      <h3>Renewing a Chaperone Licence</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>To renew a chaperone licence the customer must:</p>
        <ul>
          <li>submit a renewal application</li>
          <li>submit an up to date, signed phtotograph</li>
          <li>complete the Council's online Chaperone training module again</li>
          <li>complete a new enhanced DBS check</li>
        </ul>
      <p>
        Further details and the renewal application form can be found here:
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/child-licensing/chaperone-licence" target="_blank" rel="noopener noreferrer">
        Apply for or renew a chaperone licence | Sheffield City Council</a>
      </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Apply%20for%20a%20Chaperone%20Licence\`
        "
      >
            Send link to review further information
    </button>

    </div>
  </details>
 
  `,
 
  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "chaperone_licence_information_provided" },
  {
    type: "Information",
    keywords: [
      "chaperone",
      "licence",
      "child",
      "children",
      "shaperone",
      "chapperone",

    ],
    categories: ["Business", "General Licensing"]
  },
  { date: "02/09/2026", name: "Liz Taster" }
);


const gamblingLicencesPremises = new ContentBusiness(
  "gamblingLicencesPremises",
  "Gambling Licences - Premises",
  "Information about gambling premises licences, including new applications, transfers, variations, permits, licensing objectives and annual fees.",
  `
  <p>
    Sheffield City Council issues gambling premises licences and permits under the Gambling Act 2005.
  </p>
  <p>
    Licences or permits may be required for:
  </p>
  <ul>
    <li>Amusement arcades</li>
    <li>Casinos</li>
    <li>Betting shops and bookmakers</li>
    <li>Horse and dog tracks</li>
    <li>Bingo premises</li>
    <li>Pubs and clubs with gaming machines</li>
    <li>Adult gaming centres</li>
    <li>Licensed family entertainment centres</li>
  </ul>
  <p>
    The correct application depends on whether you are applying for a new premises licence, transferring an existing licence or changing an existing licence.
  </p>

  <details class="accordion">
    <summary class="accordion-header">
      <h3>Before Applying</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Gambling operators may need an operating licence and relevant personal licences from the Gambling Commission before applying to the Council for a premises licence.
      </p>
      <p>
        <strong>Gambling Commission licences and fees:</strong><br>
        <a href="https://www.gamblingcommission.gov.uk/licensees-and-businesses/licences-and-fees" target="_blank" rel="noopener noreferrer">
          Licences and Fees | Gambling Commission
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Gambling%20Commission%20licences%20and%20fees\`
        "
      >
        Send link to review further information
      </button>

      <p>
        Customers should obtain independent legal advice if they are unsure which licence or permit they require.
      </p>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>New Premises Application</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Use <strong>Gambling licences - Premises Application New</strong> when applying for a gambling premises licence for premises that do not already hold the required licence.
      </p>
      <p>
        The Council issues premises licences for:
      </p>
      <ul>
        <li>Casinos</li>
        <li>Betting premises and on-course betting</li>
        <li>Bingo premises</li>
        <li>Adult gaming centres</li>
        <li>Licensed family entertainment centres</li>
        <li>Racetracks</li>
      </ul>
      <p>
        The application must include the required supporting information and application fee. An application will be invalid if the correct fee is not included.
      </p>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Premises Transfer</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Use <strong>Gambling licences - Premises Transfer</strong> when an existing gambling premises licence needs to be transferred to a new licence holder.
      </p>
      <p>
        A transfer changes the person or organisation responsible for the licence. It does not automatically change the gambling activities or conditions authorised by the existing licence.
      </p>
      <p>
        The new licence holder must comply with the existing licence and its conditions.
      </p>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Premises Variation</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Use <strong>Gambling licences - Premises Variation</strong> when the existing licence holder wants to change the premises licence.
      </p>
      <p>
        This may include changes to:
      </p>
      <ul>
        <li>The licensed gambling activities</li>
        <li>The layout or area covered by the licence</li>
        <li>Licence conditions</li>
        <li>Other details about how the premises operates</li>
      </ul>
      <p>
        A variation does not transfer the licence to another person or organisation. A separate transfer application is required where the licence holder is changing.
      </p>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Other Gambling Permits and Notices</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        The Council also issues permits for:
      </p>
      <ul>
        <li>Gaming machines in members' clubs and licensed premises</li>
        <li>Gaming in members' clubs</li>
        <li>Prize gaming</li>
        <li>Unlicensed family entertainment centres</li>
      </ul>
      <p>
        The Council also endorses Temporary Use Notices and issues Provisional Statements.
      </p>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Licensing Objectives</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Applications are considered against three licensing objectives:
      </p>
      <ul>
        <li>Preventing gambling from being associated with crime or disorder</li>
        <li>Ensuring gambling is conducted fairly and openly</li>
        <li>Protecting children and vulnerable people from harm or exploitation</li>
      </ul>
      <p>
        Operators should ensure that staff understand how to identify and report safeguarding concerns involving children or vulnerable people.
      </p>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Fees and Annual Payments</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        The relevant fee must be included with the application. An application will be invalid if the correct fee is not provided.
      </p>
      <p>
        Application fees are not normally refunded if the application is withdrawn or unsuccessful.
      </p>
      <p>
        The first annual fee is payable within <strong>30 days</strong> of the premises licence being issued. Annual fees can then be paid for the different types of licensed gambling premises.
      </p>
      <p>
        <strong>Application forms, fees, annual payments and guidance:</strong><br>
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/gambling-licences" target="_blank" rel="noopener noreferrer">
          Gambling Licences | Sheffield City Council
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Gambling%20licences%20premises\`
        "
      >
        Send link to review further information
      </button>
    </div>
  </details>

  <h3>Key Information for Call Centre Staff</h3>
  <ul>
    <li>Customers must select the correct option for a <strong>new application, transfer or variation</strong>.</li>
    <li>Operators may need the relevant <strong>Gambling Commission licences</strong> before applying to the Council.</li>
    <li>The correct fee must accompany the application, or it will be invalid.</li>
    <li>A transfer changes the <strong>licence holder</strong>, while a variation changes the <strong>existing licence details</strong>.</li>
    <li>The first annual fee is payable within <strong>30 days of the licence being issued</strong>.</li>
  </ul>
  `,
  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "gambling_licenced_premises_information_provided" },
  {
    type: "Application",
    keywords: [
      "gambling licences",
      "gambling premises licence",
      "gambling premises application",
      "new gambling premises licence",
      "gambling premises transfer",
      "gambling premises variation",
      "casino licence",
      "betting premises licence",
      "bingo premises licence",
      "adult gaming centre",
      "family entertainment centre",
      "racetrack licence",
      "Gambling Commission",
      "gambling annual fee",
      "gambling license"
    ],
    categories: ["Licences and Permits", "Gambling Licensing"]
  },
  { date: "10/09/2026", name: "Andy Walker" }
);


const gamingMachinePermits = new ContentBusiness(
  "gamingMachinePermits",
  "Gaming Machine Permits",
  "Information about applying for, transferring or changing a gaming machine permit and notifying the Council about two or fewer gaming machines.",
  `
  <p>
    Sheffield City Council issues gaming machine permits for licensed premises, members' clubs and other eligible premises.
  </p>
  <p>
    The correct application depends on whether you are applying for a new permit, transferring or changing an existing permit, or notifying the Council that you intend to provide no more than two gaming machines.
  </p>

  <details class="accordion">
    <summary class="accordion-header">
      <h3>Apply for a Gaming Machine Permit</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Use the <strong>Licensed Premises Gaming Machine Permit</strong> application if you need permission to provide gaming machines at premises licensed to sell alcohol.
      </p>
      <p>
        The application must include the relevant fee. Applications submitted without the correct fee will be invalid.
      </p>
      <p>
        Application fees are not normally refunded if an application is withdrawn or unsuccessful.
      </p>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Transfer a Gaming Machine Permit</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Use the <strong>Licensed Premises Gaming Machine Permit Transfer</strong> application if the permit needs to be transferred following a change to the person or organisation responsible for the premises.
      </p>
      <p>
        Customers should check the Council webpage for the current application form, fee and supporting information required.
      </p>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Change a Gaming Machine Permit</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Use the <strong>Licensed Premises Gaming Machine Permit Variation</strong> application if changes are required to an existing permit.
      </p>
      <p>
        Customers should check the Council webpage for details of the changes that can be made and the relevant application requirements.
      </p>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Notification of Two or Fewer Gaming Machines</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Use the <strong>Notification of 2 or less gaming machines</strong> option if licensed premises want to notify the Council that they intend to provide no more than two gaming machines.
      </p>
      <p>
        Customers should check the Council webpage for the notification form and current fee.
      </p>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Gambling Licensing Objectives</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Applications are considered in line with the Gambling Act licensing objectives:
      </p>
      <ul>
        <li>Preventing gambling from being associated with crime or disorder</li>
        <li>Ensuring gambling is conducted fairly and openly</li>
        <li>Protecting children and vulnerable people from harm or exploitation</li>
      </ul>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Further Information and Applications</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        For application forms, current fees and full guidance, visit:
      </p>
      <p>
        <strong>Gambling licences:</strong><br>
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/gambling-licences" target="_blank" rel="noopener noreferrer">
          Gambling Licences | Sheffield City Council
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Gambling%20licences%20gaming\`
        "
      >
        Send link to review further information
      </button>
    </div>
  </details>

  <h3>Key Information for Call Centre Staff</h3>
  <ul>
    <li>Select the relevant option for a <strong>new permit, transfer, variation or notification of two or fewer machines</strong>.</li>
    <li>The correct fee must accompany the application.</li>
    <li>Application fees are not normally refundable.</li>
    <li>Direct customers to the Council's gambling licences webpage for the correct form, current fee and application requirements.</li>
  </ul>
  `,
  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "gambling_licenced_premises_information_provided" },
  {
    type: "Application",
    keywords: [
      "gaming machine permit",
      "licensed premises gaming machine permit",
      "gaming machine permit transfer",
      "gaming machine permit variation",
      "notification of 2 or less gaming machines",
      "two gaming machines",
      "gaming machines in licensed premises",
      "gaming machine application",
      "gaming machine fees",
      "gambling licence",
      "gambling permit",
      "gaming mashine permit"
    ],
    categories: ["Licences and Permits", "Gambling Licensing"]
  },
  { date: "10/09/2026", name: "Andy Walker" }
);


const houseToHouseCollections = new ContentBusiness(
  "houseToHouseCollections",
  "House To House Collection Permit",
  "Details of how to apply for a permit to carry out house to house collections for charity.",
  `
    <p>
      A house to house collection permit is needed for anyone planning on collecting money, items for sale or items for use from people's houses 
      or from business premises for a charitable purpose.
    </p>
    <p>
      The Council regulates smaller collectors, the Charity Commission can issue an exemption certificate to larger charities. 
    </p>
    <p>
      There is no charge for this permit, and it lasts for 1 year - customers need to apply to renew after a year.
    </p>

    <p>
      Further information and the application form can be found here: 
      <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/house-to-house-collection-permit" target="_blank" rel="noopener noreferrer">
      House to house collection permit | Sheffield City Council</a>
    </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=House%20to%20house%20collection%20permit\`
        "
      >
            Send link to review further information
    </button>
 
    <details class="accordion">
    <summary class="accordion-header">
      <h3>How to Apply</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Customers can apply online or can download an application form and submit this in the post.
      </p>
      <p>
        Applications must be made <strong>at least 28 days before the proposed collection start date</strong>.
      </p>
      <p>
        The application form requires details to be provided for:
      </p>
        <ul>
          <li>the applicant</li>
          <li>the charity or fund the collection is to benefit</li> 
          <li>the proposed collection - including the time period and location/area covered</li>
        </ul>
      <p>
        A letter of authority from the charity or fund the collection benefits must also be included with the application.
      </p>
      <p>
        Details of both routes of application can be found here: 
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/house-to-house-collection-permit" target="_blank" rel="noopener noreferrer">
        House to house collection permit | Sheffield City Council</a>
    </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=House%20to%20house%20collection%20permit\`
        "
      >
            Send link to review further information
    </button>

    </div>
  </details>

      <details class="accordion">
    <summary class="accordion-header">
      <h3>Next Steps After Application</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        On receipt of your application we will consult with South Yorkshire Police and make such other enquiries as we think fit.
      </p>
      <p>
        Where there are no issues we will issue you a permit as soon as possible.
      </p>
      <p>
        Once a permit is issued, the applicant is required to make a separate application for copies and badges for all persons
        involved in the collection. Further details can be found on the website.
      </p>
      <p>
        Applicants must wait until they have received their permit before carrying out a collection.
        Carrying out a charitable street collection without the required licence or permit may result in enforcement action.
      </p>
    </div>
  </details>
 
  `,
 
  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "charity_collections_information_provided" },
  {
    type: "Information",
    keywords: [
      "house",
      "collection",
      "collect",
      "colelction",
      "charity",
      "permit"
    ],
    categories: ["Business", "General Licensing"]
  },
  { date: "03/09/2026", name: "Liz Taster" }
);


const hypnotismAuthorisation = new ContentBusiness(
  "hypnotismAuthorisation",
  "Hypnotism Authorisation",
  "Details of how to apply for hypnotism authorisation and when it is needed.",
  `
    <p>
      Hypnotism authorisation is required for anyone who wants to show, demonstrate, or perform a hypnotism act in public within Sheffield. 
      Public hypnotism performances include hypnotism, mesmerism, and similar acts intended to induce a sleep-like state or trance that 
      increases a person's susceptibility to suggestion.
    </p>

    <p>
      <strong>Important conditions</strong>:
    </p>
      <ul>
        <li>Authorisation holders must comply with the conditions attached to any authorisation granted</li>
        <li>Hypnotism cannot be performed on anyone under 18 years of age</li>
        <li>Self-induced hypnotism is not covered by this authorisation</li>
      </ul>

    <p>
      Hypnotism authorisation is <strong>not required</strong> when the hypnotism takes place:
    </p>
      <ul>
        <li>as part of the performance of a play</li>
        <li>for scientific or research purposes</li>
        <li>for the treatment of mental or physical disease</li>
      </ul>

    <p>
      There is <strong>no cost</strong> or fee for an application for hypnotism authorisation.
    </p>


  <details class="accordion">
    <summary class="accordion-header">
    <h3>How to Apply</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Customers can apply online or can download an application form and submit this in the post.
      </p>
      <p>
        Applications must be submitted in writing and include:
      </p>
        <ul>
          <li>Details of the type of demonstration or performance.</li>
          <li>The location where the demonstration or performance will take place.</li>
          <li>A plan showing the rooms where the demonstration or performance will be held.</li>
          <li>Dates and times of the demonstration or performance.</li>
          <li>Details and copies of Public Liability Insurance.</li>
          <li>A completed privacy statement included with the application form (<em>paper submissions only</em>).</li>
      </ul>
    
      <p>
        Further information and a link to apply online can be found here:
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/hypnotism-licence" target="_blank" rel="noopener noreferrer">
        Hypnotism authorisation | Sheffield City Council</a>
      </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Hypnotism%20authorisation\`
        "
      >
            Send link to review further information
    </button>

    </div>
  </details>


  <details class="accordion">
    <summary class="accordion-header">
      <h3>What Happens After Application</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        The council considers all information provided with the application and aims to process applications within 28 days.
      </p>
      <p>
        If there are no concerns, authorisation will be granted and issued after the 28-day period.
      </p>
      <p>
        If the council is considering refusing the application, a notice of intention will be issued and the application will be determined by the licensing committee.
      </p>
      <p>
        Applicants <strong>must not perform</strong> until they have received confirmation their authorisation has been granted.
      </p>
    </div>
  </details>
 
  `,
 
  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "hypnotism_authorisation_information_provided" },
  {
    type: "Information",
    keywords: [
      "hypnotism",
      "authorisation",
      "licence",
      "performance",
      "hypnotise",
      "mesmerism",
      "mesmerise",
      "trance",
      "hpnotism",
      "hipnotism",
      "hypnotim",
      "hypno",
      "performancve",
    ],
    categories: ["Business", "General Licensing"]
  },
  { date: "10/09/2026", name: "Liz Taster" }
);


const interimAuthorityNotice = new ContentBusiness(
  "interimAuthorityNotice",
  "Interim Authority Notice",
  "Information about applying for an Interim Authority Notice when a premises licence holder dies, becomes mentally incapable or becomes insolvent.",
  `
  <p>
    An Interim Authority Notice allows premises to continue selling alcohol if the premises licence holder dies, becomes mentally incapable or becomes insolvent.
  </p>
  <p>
    It provides temporary authority while the existing premises licence is transferred or a new licence is obtained.
  </p>

  <details class="accordion">
    <summary class="accordion-header">
      <h3>When to Apply</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        You must apply within <strong>28 consecutive days</strong>, starting from the day after the premises licence became invalid.
      </p>
      <p>An application can normally be made by:</p>
      <ul>
        <li>Someone with a prescribed interest in the premises</li>
        <li>A personal representative of the former licence holder</li>
        <li>Someone with power of attorney</li>
        <li>An insolvency practitioner</li>
      </ul>
      <p>
        <strong>Eligibility and application guidance:</strong><br>
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/interim-authority-notice" target="_blank" rel="noopener noreferrer">
          Interim Authority Notice | Sheffield City Council
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Interim%20Authority%20Notice\`
        "
      >
        Send link to review further information
      </button>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Cost and Requirements</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
    <p>
      A fee is payable for this application. Details of the current fee can be found 
      on the Sheffield City Council website:         
      <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/interim-authority-notice" target="_blank" rel="noopener noreferrer">
      Interim Authority Notice | Sheffield City Council
      </a>
    </p>
      <p>You will need to provide:</p>
      <ul>
        <li>A completed application</li>
        <li>The application fee</li>
        <li>Right to Work documentation</li>
        <li>Confirmation that copies have been provided to the designated premises supervisor, South Yorkshire Police and the Home Office</li>
      </ul>
      <p>
        Full details of the required application and supporting information are available on the Council webpage.
      </p>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>What Happens Next</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        The premises may continue operating once the Interim Authority Notice has been submitted.
      </p>
      <p>
        A <strong>28-day consultation period</strong> applies. South Yorkshire Police may object if there are exceptional circumstances relating to crime prevention.
      </p>
      <ul>
        <li>If an objection is received, a Licensing Committee hearing will be arranged</li>
        <li>If there are no objections, the interim authority will remain in effect</li>
        <li>If no decision is received by the end of the consultation period, tacit consent applies</li>
      </ul>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>How Long It Lasts</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        An Interim Authority Notice lasts for a maximum of <strong>3 months</strong>.
      </p>
      <p>
        An application to transfer the premises licence must be submitted within this period. If this is not done, the licence will expire.
      </p>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Apply Online</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        You can apply and pay online.
      </p>
      <p>
        <strong>Apply for an Interim Authority Notice:</strong><br>
        <a href="https://www.gov.uk/apply-for-a-licence/premises-licence/sheffield/change-5" target="_blank" rel="noopener noreferrer">
          Apply and Pay Online | GOV.UK
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Apply%20for%20Interim%20Authority%20Notice\`
        "
      >
        Send link to review further information
      </button>
    </div>
  </details>

  <h3>Key Information for Call Centre Staff</h3>
  <ul>
    <li>The application must be submitted within <strong>28 consecutive days</strong> of the premises licence becoming invalid.</li>
    <li>The notice lasts for a maximum of <strong>3 months</strong>.</li>
    <li>The premises licence must be transferred within this period or it will expire.</li>
  </ul>
  `,
  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "premises_licence_information_provided" },
  {
    type: "Application",
    keywords: [
      "Interim Authority Notice",
      "premises licence holder",
      "premises licence transfer",
      "licence holder died",
      "insolvent licence holder",
      "temporary alcohol authority",
      "Licensing Committee",
      "28 day application",
      "interim authority fee",
      "transfer premises licence",
      "alcohol licence",
      "interim authority"
    ],
    categories: ["Licences, Permits and Registrations", "Alcohol Licensing"]
  },
  { date: "09/09/2026", name: "Andy Walker" }
);


const marriagePremisesApproval = new ContentBusiness(
  "marriagePremisesApproval",
  "Marriage and Civil Partnership Premises Approval",
  "Details of how to apply for a marriages and civil partnerships approval for a premises, and what premises this is permitted for.",
  `
    <p>
      The Council can approve premises like hotels and stately homes to be used for civil marriage and civil partnership ceremonies.
      We can also now approve religious premises for the ceremonies of civil partnerships.
    </p>
    <p>
      For a premises to be eligible it must be a permanently immovable structure, and be considered a seemly and dignified venue for the proceedings.
      Ceremonies must take place in an identifiable and distinct part of those premises.
    </p>
    <p>
      The current <strong>application cost</strong> can be found on the council website. If granted approval lasts for <strong>three years</strong>.
    </p>
    <p>
      Full details of the eligibility requirements of different premises types and application forms can be found here:
      <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/marriage-civil-partnership-premises-approval" target="_blank" rel="noopener noreferrer">
      Marriage and civil partnership premises approval | Sheffield City Council</a>
    </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Marriage%20and%20civil%20partnership%20premises%20approval\`
        "
      >
            Send link to review further information
    </button>


  <details class="accordion">
    <summary class="accordion-header">
      <h3>How to Apply</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        The application for premises approval must be made by the proprietor or a trustee of the premises.
      </p>
      <p>
        Customers can apply online or can download an application form and submit this in the post.
      </p>
      <p>
        As well as the completed application form and fee, applicants must also provide:
      </p>
        <ul>
          <li>details of a 'responsible person' for the venue</li>
          <li>three copies of a plan of the premises which clearly identifies the room(s) in which the proceedings will take place</li>
          <li>written consent from the person specified or governing authority of the religious organisation (religious premises only)</li>
        </ul>
      <p>
        There are six different application forms on the website. There are different forms for secular and religious premises, and for each there is a separate form
        to <strong>apply</strong> for, <strong>renew</strong> or make a <strong>change</strong> to an approval. 
        Please encourage the customer to ensure they use and submit the correct form for their venue and circumstances. 
      </p>
      <p>
        All application forms can be found here:
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/marriage-civil-partnership-premises-approval" target="_blank" rel="noopener noreferrer">
        Marriage and civil partnership premises approval | Sheffield City Council</a>
      </p>
	
    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Marriage%20and%20civil%20partnership%20premises%20approval\`
        "
      >
            Send link to review further information
    </button>

    </div>
  </details>


  <details class="accordion">
    <summary class="accordion-header">
      <h3>What Happens After Application</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Once an application is submitted, the council will advertise it in the local press and on the council website.
        The consultation period for the application will commence from the date of advertisement and last for a period of 21 days.
      </p>
      <p>
        As soon as possible after the application is received, we will contact the applicant to arrange an appointment to 
        inspect the premises along with the superintendent registrar.
      </p>
      <p>
        If there are no issues with an application and it meets all the criteria, the approval will be issued after the 21 day consultation period ends.
      </p>
      <p>
        If there are issues or objections to an application we will notify the applicant as soon as is reasonably practical. 
        The application will then be decided on by our licensing committee and we will invite the applicant to attend.
      </p>
    </div>
  </details>


    <details class="accordion">
    <summary class="accordion-header">
      <h3>How to Make  Changes</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Changes can be made to premises approval using the <strong>'Make a change'</strong> application form for either a secular or religious premises.
      </p>
      <p>
        Changes that may need to be made include changes to the name of the premises or responsible person(s), changes to contact details, or other material changes.
      </p>
      <p>
        Customers should also be advised to use this form if they want to surrender or transfer a license.
      </p>
    </div>
  </details>
    
 
    <details class="accordion">
    <summary class="accordion-header">
      <h3>Ineligible premises</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Under current regulations the term 'premises' is defined as a permanently immovable structure comprising of at least one room.
      </p>
      <p>
        The following are outside this definition are not eligible for approval:
      </p>
        <ul>
          <li>open air</li>
          <li>a tent</li>
          <li>a marquee</li>
          <li>any other temporary structure</li>
          <li>most forms of transport</li>
        </ul>
      <p>
        Further details around eligibility criteria for venue can be found on the website:
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/marriage-civil-partnership-premises-approval" target="_blank" rel="noopener noreferrer">
        Marriage and civil partnership premises approval | Sheffield City Council</a>
      </p>
	
    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Marriage%20and%20civil%20partnership%20premises%20approval\`
        "
      >
            Send link to review further information
    </button>

    </div>
  </details>
 
  `,
 
  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "marriage_premises_information_provided" },
  {
    type: "Information",
    keywords: [
      "wedding",
      "marriage",
      "civil",
      "partnership",
      "venue",
      "venues",
      "premises",
      "ceremony",
      "ceremonies",
      "apply",
      "renew",
      "change",
      "weddnig",
      "cicil",
      "civill",
      "partership",
      "seremony",
      "marrage",
      "marraige",
      "premisses"

    ],
    categories: ["Business", "General Licensing"]
  },
  { date: "04/09/2026", name: "Liz Taster" }
);


const minorVariationPremisesLicence = new ContentBusiness(
  "minorVariationPremisesLicence",
  "Minor Variation to a Premises Licence or Club Premises Certificate",
  "Information about making minor changes to a premises licence or club premises certificate, including eligibility, costs, application requirements and consultation.",
  `
  <p>
    A minor variation is a simplified process for making small changes to a premises licence or club premises certificate.
  </p>
  <p>
    It can only be used where the proposed changes will not negatively affect the licensing objectives.
  </p>

  <details class="accordion">
    <summary class="accordion-header">
      <h3>Changes That May Be Allowed</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        A minor variation may be suitable for:
      </p>
      <ul>
        <li>Minor changes to the premises layout</li>
        <li>Small changes to licensing hours</li>
        <li>Removing outdated or unenforceable conditions</li>
        <li>Adding voluntary conditions</li>
        <li>Adding certain licensable activities</li>
      </ul>
      <p>
        It cannot be used to:
      </p>
      <ul>
        <li>Extend the length of a licence</li>
        <li>Make substantial changes to the premises</li>
        <li>Change the Designated Premises Supervisor</li>
        <li>Add the sale or supply of alcohol</li>
        <li>Authorise alcohol sales between 11pm and 7am</li>
        <li>Increase the hours during which alcohol may be supplied</li>
      </ul>
      <p>
        If the changes are not suitable for a minor variation, a full variation of the premises licence or club premises certificate will be required.
      </p>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Who Can Apply</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        The application can be made by:
      </p>
      <ul>
        <li>The premises licence or club premises certificate holder</li>
        <li>An authorised agent</li>
        <li>A solicitor acting for the holder</li>
      </ul>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Cost and Application Requirements</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
    <p>
      A fee is payable for this application and is generally non-refundable. Details of 
      the current fee can be found on the Sheffield City Council website.
    </p>
      <p>
        Applicants must provide:
      </p>
      <ul>
        <li>A completed minor variation application</li>
        <li>A new premises plan if the layout is changing</li>
        <li>The original licence or certificate and summary, or an explanation if these cannot be provided</li>
        <li>A notice displayed at the premises for <strong>10 consecutive working days</strong>, starting the day after the application is submitted</li>
      </ul>
      <p>
        The Council cannot advise whether a minor or full variation is required. Applicants may need to obtain independent legal advice.
      </p>
      <p>
        <strong>Full application requirements and advertising guidance:</strong><br>
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/minor-variation-premises-licence-club-premises-certificate" target="_blank" rel="noopener noreferrer">
          Minor Variation to a Premises Licence or Club Premises Certificate | Sheffield City Council
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Minor%20variation%20premises%20licence\`
        "
      >
        Send link to review further information
      </button>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>What Happens Next</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        A <strong>10-working-day consultation period</strong> begins on the first working day after the application is received.
      </p>
      <p>
        The Council must decide the application within <strong>15 working days</strong> of receipt:
      </p>
      <ul>
        <li>The application will be granted if the changes will not negatively affect the licensing objectives</li>
        <li>The application will be refused if the proposed changes could negatively affect the licensing objectives</li>
        <li>If no decision is made within 15 working days, the application is treated as refused and the fee will be returned</li>
      </ul>
      <p>
        Tacit consent does not apply, so applicants must not assume the variation has been granted.
      </p>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Apply Online</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Use the online service to apply for a minor variation to a premises licence or club premises certificate.
      </p>
      <p>
        <strong>Apply for a minor variation:</strong><br>
        <a href="https://www.gov.uk/apply-for-a-licence/premises-licence/sheffield/change-8" target="_blank" rel="noopener noreferrer">
          Apply for a Minor Variation | GOV.UK
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Apply%20for%20minor%20variation\`
        "
      >
        Send link to review further information
      </button>
    </div>
  </details>

  <h3>Key Information for Call Centre Staff</h3>
  <ul>
    <li>A minor variation is only suitable for <strong>small changes that will not negatively affect the licensing objectives</strong>.</li>
    <li>The Council must decide the application within <strong>15 working days</strong>.</li>
    <li>Tacit consent does not apply, so the applicant must wait for a decision before treating the variation as granted.</li>
  </ul>
  `,
  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "premises_licence_information_provided" },
  {
    type: "Application",
    keywords: [
      "minor variation",
      "premises licence minor variation",
      "club premises certificate variation",
      "change premises layout",
      "change licensing hours",
      "licence conditions",
      "minor variation fee",
      "licensing consultation",
      "premises notice",
      "full variation",
      "apply for minor variation",
      "minor varation"
    ],
    categories: ["Licences and Permits", "Alcohol Licensing"]
  },
  { date: "09/09/2026", name: "Andy Walker" }
);


const notificationOfAnInterest = new ContentBusiness(
  "notificationOfAnInterest",
  "Notification of an Interest",
  "Information about registering a legal interest in licensed premises, including eligibility, notifications, costs and how to apply.",
  `
  <p>
    If you have a legal interest in licensed premises, you can ask the Council to notify you about relevant changes to the property's licensing record.
  </p>
  <p>
    Registering your interest is optional and is not a legal requirement.
  </p>
  <p>
    <strong>Further information:</strong><br>
    <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/notification-interest" target="_blank" rel="noopener noreferrer">
      Notification of an Interest | Sheffield City Council
    </a>
  </p>
  <button
    type="button"
    class="dform_widget email-btn dform_widget_type_button"
    aria-label="For further information send link"
    onclick="
      window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
        KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
      }interactionid=\${KDF.getParams().interactionid}&sel_service=Notification%20of%20an%20interest\`
    "
  >
    Send link to review further information
  </button>

  <details class="accordion">
    <summary class="accordion-header">
      <h3>Who Can Apply?</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>You can apply if you are:</p>
      <ul>
        <li>The freeholder or leaseholder</li>
        <li>A legal mortgagee</li>
        <li>An occupier of the premises</li>
        <li>Another person prescribed by the Secretary of State</li>
      </ul>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>What You Will Be Told About</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        While the notice is active, the Council will tell you about relevant changes involving:
      </p>
      <ul>
        <li>Premises licences</li>
        <li>Club premises certificates</li>
        <li>Provisional statements</li>
        <li>Temporary Event Notices</li>
      </ul>
      <p>
        You will also be told about your right to request a copy of the relevant information.
      </p>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Cost and Duration</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <ul>
        <li>A fee is payable for this application. Details of the current fee can be found on the Sheffield City Council website:
            <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/notification-interest" target="_blank" rel="noopener noreferrer">
            Notification of an Interest | Sheffield City Council
            </a></li>
        <li>The notice lasts for 12 months</li>
        <li>You must submit a new application when the notice expires</li>
      </ul>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Apply and Pay Online</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        You must provide a completed application and pay the application fee. The Council aims to acknowledge your notification within 14 days.
      </p>
      <p>
        If you have not received a response within 14 days, you may act as though the application has been granted.
      </p>
      <p>
        <strong>Apply for a notification of an interest:</strong><br>
        <a href="https://www.gov.uk/apply-for-a-licence/premises-licence/sheffield/change-4" target="_blank" rel="noopener noreferrer">
          Apply and Pay Online | GOV.UK
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Apply%20for%20notification%20of%20interest\`
        "
      >
        Send link to review further information
      </button>
    </div>
  </details>

  <h3>Key Information for Call Centre Staff</h3>
  <ul>
    <li>Registering an interest is optional and is for people with a <strong>legal interest in licensed premises</strong>.</li>
    <li>The Council aims to acknowledge applications within <strong>14 days</strong>.</li>
    <li>Customers can <strong>apply and pay online</strong>.</li>
  </ul>
  `,
  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "premises_licence_information_provided" },
  {
    type: "Application",
    keywords: [
      "notification of an interest",
      "licensed premises interest",
      "premises licence notification",
      "licence changes",
      "freeholder",
      "leaseholder",
      "legal mortgagee",
      "club premises certificate",
      "Temporary Event Notice",
      "provisional statement",
      "licensing register",
      "notification of interest"
    ],
    categories: ["Licences, Permits and Registrations", "Alcohol Licensing"]
  },
  { date: "09/09/2026", name: "Andy Walker" }
);


const PavementCafeLicencesHighways = new ContentBusiness(
  "PavementCafeLicencesHighways",
  "Pavement Cafe Licences",
  "Details of Pavement Cafe licences under the Highways Act - including criteria and how to apply.",
  `
    <p>
      A licence is needed to put tables and chairs outside a premises on the highway.
    </p>

    <p>
      Pavement café licence requirements:
    </p>
      <ul>
        <li>keep within the shop frontage - unless you have special consent to use other areas</li>
        <li>control and clear litter and debris in and around your pavement café</li>
        <li>provide tap barriers around your pavement café area so that visually impaired people can find their way around it safely</li>
        <li>leave at least a 1.5 meter clear space between the outside of your tap barriers and the outer edge of the footpath</li>
      </ul>

    <p>
      A <em>premises can apply for licence under the Highways Act 1980</em> if <strong>any</strong> of the following apply:
    </p>
      <ul>
        <li>the premises does not sell food or drink</li>
        <li>they wish to use furniture that is not removable</li>
        <li>they intend to have music speakers</li>
      </ul>
    <p>
      If none of the above apply, they may be able to apply for licence under the Levelling Up and Regeneration Act 2023.
    </p>

    <p>
      <em>Please note</em>: Additional permissions are required for the sale of alcohol or to play amplified music.
    </p>

    <p>
      The <strong>cost</strong> of a pavement café licence is set out on the council website. Please check the current fees and charges for up-to-date pricing.
      </br>The licence lasts for <strong>1 year</strong> and must be renewed annually.
    </p>

    <p>
        Once an application application is submitted, the applicant must post a public notice on your premises advertising your application.
        This must be <strong>displayed for 28 days</strong>. 
        </br>If there are no issues, the Council will issue the licence after the 28 day consultation period.
    </p>

    <p>
      Full details around eligibility criteria and the application process can be found here:
      <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/pavement-cafe-licence" target="_blank" rel="noopener noreferrer">
      Pavement café licences | Sheffield City Council</a>
    </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Pavement%20cafe%20licences\`
        "
      >
            Send link to review further information
    </button>

    <p>
      Details of the application requirements and a link to the online application can be found here:
      <a href="https://www.sheffield.gov.uk/utilities/form/business/licences-permits-registrations/apply-pavement-cafe-licence-start" target="_blank" rel="noopener noreferrer">
      Apply for a pavement café licence | Sheffield City Council</a>
    </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Apply%20for%20a%20pavement%20cafe%20licence\`
        "
      >
            Send link to review further information
    </button>
 
  `,
 
  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "pavement_cafe_information_provided" },
  {
    type: "Information",
    keywords: [
      "pavement",
      "cafe",
      "licence",
      "street",
      "highway",
      "permit",
      "shop",
      "café",
    ],
    categories: ["Business", "General Licensing"]
  },
  { date: "10/09/2026", name: "Liz Taster" }
);


const personalLicences = new ContentBusiness(
  "personalLicences",
  "Personal Licences",
  "Information about applying for a personal licence, relevant convictions, licence validity, changing personal details and replacing a licence.",
  `
  <p>
    A personal licence allows an individual to supply alcohol or authorise its supply under a premises licence. If you live in Sheffield, you must apply to Sheffield City Council.
  </p>

  <details class="accordion">
    <summary class="accordion-header">
      <h3>Apply for a Personal Licence</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        A fee is payable for this application. Details of the <strong>current fee</strong> can be found on 
        the Sheffield City Council website. A payment link will be sent after the application 
        form has been received. Cash and cheque payments are not accepted.
      </p>
      <p>Applicants must:</p>
      <ul>
        <li>Have the right to work in the UK</li>
        <li>Provide evidence of their right to work or a Home Office share code</li>
        <li>Declare any relevant unspent criminal convictions</li>
        <li>Submit the required application form and supporting documents</li>
      </ul>
      <p>
        Original identity documents should not be sent to the Council.
      </p>
      <p>
        <strong>Application form and guidance:</strong><br>
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/alcohol/personal-licences" target="_blank" rel="noopener noreferrer">
          Personal Licences | Sheffield City Council
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Apply%20for%20a%20personal%20licence\`
        "
      >
        Send link to review further information
      </button>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Relevant Convictions</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Relevant unspent convictions must be declared. The Council may need to consult South Yorkshire Police, which can increase the time taken to process the application.
      </p>
      <p>
        You must also report any relevant convictions received after your personal licence has been granted.
      </p>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Personal Licence Validity</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Personal licences remain valid indefinitely unless they are surrendered, suspended, revoked or declared forfeit by a court.
      </p>
      <p>The licence has two parts:</p>
      <ul>
        <li>A paper licence</li>
        <li>A licence card</li>
      </ul>
      <p>
        Both parts must be returned when requesting changes to the licence.
      </p>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Change Your Name or Address</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        You must notify the Council as soon as possible if your name or address changes.
      </p>
      <p>
        A fee is payable for this amendment, and both the paper licence and licence card 
        must be returned for amendment. Details of the current fee can be found on the 
        Sheffield City Council website.
      </p>
      <p>
        Failure to report a change may result in a fine of up to £2,500.
      </p>
      <p>
        <strong>Change your personal licence details:</strong><br>
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/alcohol/personal-licences" target="_blank" rel="noopener noreferrer">
          Change Your Personal Licence Details | Sheffield City Council
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Change%20personal%20licence%20details\`
        "
      >
        Send link to review further information
      </button>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Lost, Stolen or Damaged Licences</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        You can request a replacement if your personal licence is lost, stolen, damaged or destroyed.
      </p>
      <p>
        A replacement fee applies. Please check the council website for current fees and charges.
      </p>
      <p>
        <strong>Request a replacement personal licence:</strong><br>
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/alcohol/personal-licences" target="_blank" rel="noopener noreferrer">
          Replace a Personal Licence | Sheffield City Council
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Replace%20a%20personal%20licence\`
        "
      >
        Send link to review further information
      </button>
    </div>
  </details>

  <h3>Key Information for Call Centre Staff</h3>
  <ul>
    <li>Sheffield residents must apply to <strong>Sheffield City Council</strong> for a personal licence.</li>
    <li>Personal licences normally remain valid <strong>indefinitely</strong>.</li>
    <li>Changes and replacement licences incur a fee.</li>
  </ul>
  `,
  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "personal_licence_information_provided" },
  {
    type: "Application",
    keywords: [
      "personal licence",
      "apply for personal licence",
      "alcohol licence",
      "sell alcohol",
      "authorise alcohol sales",
      "personal licence fee",
      "right to work",
      "relevant convictions",
      "change personal licence",
      "replace personal licence",
      "lost personal licence",
      "personal lisence"
    ],
    categories: ["Licences, Permits and Registrations", "Alcohol Licensing"]
  },
  { date: "09/09/2026", name: "Andy Walker" }
);


const premisesLicence = new ContentBusiness(
  "premisesLicence",
  "Premises Licence",
  "Information about premises licences, licensable activities, application requirements, fees, consultation and changing an existing licence.",
  `
  <p>
    A premises licence is required to carry out licensable activities from a premises.
  </p>
  <p>
    Licensable activities include:
  </p>
  <ul>
    <li>Selling alcohol</li>
    <li>Providing regulated entertainment</li>
    <li>Providing hot food or drink between 11pm and 5am</li>
  </ul>
  <p>
    The application must state which activities will take place and the proposed days and times.
  </p>

  <details class="accordion">
    <summary class="accordion-header">
      <h3>Apply for a Premises Licence</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Applicants must be aged 18 or over. A premises can include a building, outdoor space, moveable structure, vehicle or vessel.
      </p>
      <p>
        An application will normally require:
      </p>
      <ul>
        <li>A completed application form</li>
        <li>A plan of the premises</li>
        <li>The relevant application fee</li>
        <li>Details of the proposed activities and operating hours</li>
        <li>Evidence of the right to work in the UK, where required</li>
        <li>A Designated Premises Supervisor if alcohol will be sold</li>
        <li>Evidence that the application has been advertised correctly</li>
      </ul>
      <p>
        <strong>Application requirements, fees and guidance:</strong><br>
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/alcohol/premises-licence" target="_blank" rel="noopener noreferrer">
          Premises Licence | Sheffield City Council
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Premises%20licence\`
        "
      >
        Send link to review further information
      </button>

      <p>
        <strong>Apply online:</strong><br>
        <a href="https://www.gov.uk/apply-for-a-licence/premises-licence/sheffield/apply-1" target="_blank" rel="noopener noreferrer">
          Apply for a Premises Licence | GOV.UK
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Apply%20for%20premises%20licence\`
        "
      >
        Send link to review further information
      </button>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Fees</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Application and annual fees depend on the premises' rateable value.
      </p>
      <p>
        Higher charges may apply where:
      </p>
      <ul>
        <li>The premises mainly sells alcohol</li>
        <li>The venue can accommodate more than 5,000 people</li>
      </ul>
      <p>
        An annual fee must be paid on the anniversary of the date the licence was granted.
      </p>
      <p>
        Current fees and payment links are available on the Council website:         
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/alcohol/premises-licence" target="_blank" rel="noopener noreferrer">
        Premises Licence | Sheffield City Council
        </a>.
      </p>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>What Happens After You Apply</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        A 28-day consultation period begins after the application is received.
      </p>
      <p>
        If no relevant objections are received, the licence may be granted. If relevant objections are received, a hearing may be required before a decision is made.
      </p>
      <p>
        Application and licence details are published on the Council's public register.
      </p>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>How Long the Licence Lasts</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        A permanent premises licence normally remains valid until it is surrendered or revoked. A time-limited licence expires at the end of the period specified.
      </p>
      <p>
        The Council must be contacted if the licence holder dies, becomes incapable, becomes insolvent or the business closes.
      </p>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Change an Existing Licence</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        You can apply to change the name or address shown on an existing premises licence.
      </p>
      <p>
        <strong>Change an existing licence:</strong><br>
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/alcohol/premises-licence" target="_blank" rel="noopener noreferrer">
          Change a Premises Licence | Sheffield City Council
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Change%20existing%20premises%20licence\`
        "
      >
        Send link to review further information
      </button>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Club Premises</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Voluntary or social clubs may need a club premises certificate instead of a premises licence.
      </p>
      <p>
        <strong>Apply for a club premises certificate:</strong><br>
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/apply-club-premises-certificate" target="_blank" rel="noopener noreferrer">
          Apply for a Club Premises Certificate | Sheffield City Council
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Apply%20club%20premises%20certificate\`
        "
      >
        Send link to review further information
      </button>
    </div>
  </details>

  <h3>Key Information for Call Centre Staff</h3>
  <ul>
    <li>A premises licence is required for activities such as <strong>selling alcohol, regulated entertainment or late-night refreshment</strong>.</li>
    <li>Applicants must provide the <strong>required form, premises plan, fee and supporting information</strong>.</li>
    <li>A <strong>28-day consultation period</strong> applies after an application is received.</li>
    <li>An <strong>annual fee</strong> must be paid to keep the licence in force.</li>
  </ul>
  `,
  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "premises_licence_information_provided" },
  {
    type: "Application",
    keywords: [
      "premises licence",
      "apply for premises licence",
      "alcohol licence",
      "sell alcohol",
      "regulated entertainment",
      "late night refreshment",
      "licensing hours",
      "premises licence fees",
      "Designated Premises Supervisor",
      "club premises certificate",
      "premises license",
      "licence application"
    ],
    categories: ["Licences and Permits", "Alcohol Licensing"]
  },
  { date: "09/09/2026", name: "Andy Walker" }
);


const provisionalStatement = new ContentBusiness(
  "provisionalStatement",
  "Provisional Statement",
  "Information about applying for a provisional statement before construction or alteration work begins, including application requirements, advertising and consultation.",
  `
  <p>
    A provisional statement indicates whether a premises licence is likely to be granted before construction or alteration work begins.
  </p>
  <p>
    Applying is optional and does not allow licensable activities to take place. A full premises licence must still be obtained before the premises can be used for activities such as selling alcohol, providing regulated entertainment or serving late-night refreshment.
  </p>
  <p>
    Applicants are advised to discuss their proposals with the relevant responsible authorities before applying.
  </p>

  <details class="accordion">
    <summary class="accordion-header">
      <h3>Who Can Apply</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>You can apply if you:</p>
      <ul>
        <li>Are aged 18 or over</li>
        <li>Have an interest in premises being constructed or altered</li>
      </ul>
      <p>
        Vessels, vehicles and moveable structures that are not permanently situated or moored cannot apply.
      </p>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Cost and Application Requirements</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
  <p>
    A fee is payable for this application. Details of the current fee can be found on the 
    Sheffield City Council website.
  </p>
      <p>The application must include:</p>
      <ul>
        <li>A completed application form</li>
        <li>Details of the applicant's interest in the premises</li>
        <li>The proposed licensable activities and operating hours</li>
        <li>Details of how the licensing objectives will be supported</li>
        <li>A detailed plan of the proposed works</li>
        <li>A plan of the premises</li>
        <li>Evidence that the application has been advertised correctly</li>
        <li>Confirmation that responsible authorities have received the application, unless applying online</li>
      </ul>
      <p>
        <strong>Full application, premises plan and advertising requirements:</strong><br>
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/provisional-statement" target="_blank" rel="noopener noreferrer">
          Provisional Statement | Sheffield City Council
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Provisional%20statement\`
        "
      >
        Send link to review further information
      </button>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Premises Plan</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        The premises plan should normally be drawn to a scale of <strong>1:100</strong> and show relevant features, including:
      </p>
      <ul>
        <li>The premises boundary and internal and external walls</li>
        <li>Entrances, exits and escape routes</li>
        <li>Areas where licensable activities will take place</li>
        <li>Stages, raised areas, stairs and lifts</li>
        <li>Toilets and kitchen areas</li>
        <li>Fire safety and other safety equipment</li>
        <li>Fixed structures that could affect access or escape routes</li>
      </ul>
      <p>
        Customers should check the full plan requirements before submitting an application.
      </p>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Advertising the Application</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>The application must be advertised:</p>
      <ul>
        <li>In a local newspaper</li>
        <li>By displaying a notice at the premises</li>
      </ul>
      <p>
        The newspaper notice must normally be published within <strong>10 working days</strong> of submitting the application.
      </p>
      <p>
        The premises notice must be displayed for at least <strong>28 consecutive days</strong>, beginning the day after the application is submitted. It must be:
      </p>
      <ul>
        <li>A4 size or larger</li>
        <li>Pale blue</li>
        <li>Printed clearly in black text using a font size of at least 16</li>
        <li>Displayed where it can be read from outside the premises</li>
      </ul>
      <p>
        Additional notices may be required for premises with a large external boundary. Full advertising requirements are available on the Council webpage.
      </p>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Responsible Authorities</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        If the application is submitted online, copies will be provided to the responsible authorities automatically.
      </p>
      <p>
        If the application is not submitted online, the applicant must send the complete application and supporting documents to all relevant responsible authorities.
      </p>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>What Happens Next</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        A <strong>28-day consultation period</strong> begins after the application is received. Responsible authorities, local residents and other interested parties can submit representations during this period.
      </p>
      <ul>
        <li>If no relevant representations are received, the provisional statement may be granted</li>
        <li>If relevant representations are received, a hearing will be required</li>
        <li>The hearing will normally take place within <strong>20 working days</strong> after the consultation period ends</li>
      </ul>
      <p>
        The applicant will be notified in writing if a hearing is required.
      </p>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>How Long It Lasts</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        A provisional statement does not have an expiry date. However, applicants are advised to apply for a full premises licence as soon as possible because circumstances may change and later objections may still be received.
      </p>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Apply Online</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        <strong>Apply for a provisional statement:</strong><br>
        <a href="https://www.gov.uk/apply-for-a-licence/premises-licence/sheffield/apply-2" target="_blank" rel="noopener noreferrer">
          Apply for a Provisional Statement | GOV.UK
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Apply%20for%20provisional%20statement\`
        "
      >
        Send link to review further information
      </button>
    </div>
  </details>

  <h3>Key Information for Call Centre Staff</h3>
  <ul>
    <li>A provisional statement indicates whether a premises licence is likely to be granted <strong>before construction or alteration work begins</strong>.</li>
    <li>The application must include the required plans, supporting information and evidence of advertising.</li>
    <li>A <strong>28-day consultation period</strong> applies after the application is received.</li>
  </ul>
  `,
  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "premises_licence_information_provided" },
  {
    type: "Application",
    keywords: [
      "provisional statement",
      "apply for provisional statement",
      "premises under construction",
      "premises alteration",
      "premises licence",
      "licensable activities",
      "premises plan",
      "provisional statement fee",
      "application advertising",
      "licensing consultation",
      "provisional licence",
      "provisonal statement"
    ],
    categories: ["Licences and Permits", "Alcohol Licensing"]
  },
  { date: "09/09/2026", name: "Andy Walker" }
);


const removeDPSFromCommunityPremises = new ContentBusiness(
  "removeDPSFromCommunityPremises",
  "Remove the Designated Premises Supervisor from Community Premises",
  "Information about transferring responsibility for alcohol sales from a Designated Premises Supervisor to the management committee or board of community premises.",
  `
  <p>
    Community premises can apply to transfer responsibility for alcohol sales from a Designated Premises Supervisor (DPS) to the premises' management committee or board.
  </p>
  <p>
    This allows alcohol to be sold without a named DPS.
  </p>

  <details class="accordion">
    <summary class="accordion-header">
      <h3>Eligible Community Premises</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Community premises may include:
      </p>
      <ul>
        <li>Church or chapel halls</li>
        <li>Village, parish or community halls</li>
        <li>Similar buildings mainly used by the community</li>
      </ul>
      <p>
        Eligibility will be considered individually where it is not clear whether the building qualifies.
      </p>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Who Can Apply</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        The application must be made by the committee or board responsible for managing the premises.
      </p>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Cost and Application Requirements</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        The fee for premises that already hold a premises licence is available on the 
        council website. Please check the current fees and charges for up-to-date pricing 
        information.
      </p>
      <p>
        There is no additional fee if the request is submitted with an application for a new premises licence or a full variation.
      </p>
      <p>
        The application must include:
      </p>
      <ul>
        <li>The completed application form</li>
        <li>The original premises licence, if one is already held</li>
        <li>Details of how the premises and alcohol sales will be managed</li>
        <li>Information about the committee structure and key officers</li>
        <li>Relevant constitution or management documents</li>
      </ul>
      <p>
        If the application is not made online, a copy must also be sent to South Yorkshire Police.
      </p>
      <p>
        <strong>Full application requirements and guidance:</strong><br>
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/remove-designated-premises-supervisor-community-premises" target="_blank" rel="noopener noreferrer">
          Remove the Designated Premises Supervisor from Community Premises | Sheffield City Council
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Remove%20DPS%20from%20community%20premises\`
        "
      >
        Send link to review further information
      </button>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>What Happens Next</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        A <strong>28-day consultation period</strong> begins after the Council and South Yorkshire Police receive the application.
      </p>
      <ul>
        <li>South Yorkshire Police may object on crime and disorder grounds</li>
        <li>If an objection is received, a Licensing Committee hearing will normally be held within 20 working days after the consultation closes</li>
        <li>If no objection is received, the application will normally be granted</li>
      </ul>
      <p>
        Where the request accompanies a new premises licence or full variation, that application must be decided first.
      </p>
      <p>
        Tacit consent may apply, but applicants should contact the Council after the consultation period to confirm the application status.
      </p>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Apply Online</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Use the online service if the management committee or board wants to take responsibility for alcohol sales instead of a named DPS.
      </p>
      <p>
        <strong>Apply to remove the DPS requirement:</strong><br>
        <a href="https://www.gov.uk/apply-for-a-licence/premises-licence/sheffield/apply-3" target="_blank" rel="noopener noreferrer">
          Apply to Remove the DPS from Community Premises | GOV.UK
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Apply%20to%20remove%20DPS%20community%20premises\`
        "
      >
        Send link to review further information
      </button>
    </div>
  </details>

  <h3>Key Information for Call Centre Staff</h3>
  <ul>
    <li>The application is only available to qualifying <strong>community premises</strong>.</li>
    <li>The premises' management committee or board must take responsibility for supervising alcohol sales.</li>
    <li>A <strong>28-day consultation period</strong> applies.</li>
  </ul>
  `,
  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "premises_licence_information_provided" },
  {
    type: "Application",
    keywords: [
      "remove designated premises supervisor",
      "remove DPS",
      "community premises",
      "community hall",
      "church hall",
      "chapel hall",
      "village hall",
      "parish hall",
      "management committee",
      "alcohol sales",
      "premises licence",
      "remove DPS requirement"
    ],
    categories: ["Licences and Permits", "Alcohol Licensing"]
  },
  { date: "09/09/2026", name: "Andy Walker" }
);


const scrapMetalLicences = new ContentBusiness(
  "scrapMetalLicencese",
  "Scrap Metal Licences",
  "Details about scrap metal dealers licences - including collectors and site licences, and how to change details of a licence.",
  `
    <p>
      Anyone who is a scrap metal dealer in Sheffield you must apply to Sheffield City Council for a licence. 
      A customer needs a licence if they operate a business that involves buying or selling scrap metal of any type, including motor salvage. 
    </p>

    <p>
      Anyone can apply for a scrap metal licence, but the council must be satisfied that an applicant is suitable.
    </p>

    <p>
      There are two types of scrap metal dealer licences:
    </p>
      <ul>
        <li>a <strong>site</strong> licence</li>
        <li>a <strong>collector's</strong> licence</li>
      </ul>
    
    <p>
      An individual can only hold one of these licences at a time in Sheffield (or any local authority), they cannot hold both.
    </p>

    <p>
      Full details about scrap metal licences can be found here: 
      <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/scrap-metal-dealers-licence" target="_blank" rel="noopener noreferrer">
      Scrap metal dealers licence | Sheffield City Council</a>
    </p>
  
    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Scrap%20metal%20dealers%20licence\`
        "
      >
            Send link to review further information
    </button>
 
    <details class="accordion">
    <summary class="accordion-header">
      <h3>Site Licence</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        A site licence is for anyone who wants to store or trade scrap metal at a <strong><em>fixed site</em></strong> or sites.
      </p>
      <p>
        To get a site licence, the customer must identify all of the sites in Sheffield where they operate their scrap metal or motor salvage business. 
        </br>They also need to name a site manager for each site.
      </p>
      <p>
        Once obtained, the licence must be displayed in a prominent place in an area accessible to the public. 
      </p>
      <p>
        Licences are <strong>valid for three years</strong> - holders are responsible for renewing their licence in good time before it expires.
      </p>

      <h4>Costs</h4>
      <p>
        A fee is payable for a <strong>new site licence</strong> or to <strong>renew</strong> an existing site licence.
      </p>
      <p>
        A fee is also charged for a <strong>copy</strong> of a licence. 
      </p>
      <p>
        Details of current fees can be found on the Sheffield City Council website:
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/scrap-metal-dealers-licence" target="_blank" rel="noopener noreferrer">
        Scrap metal dealers licence | Sheffield City Council</a>
      </p>
    </div>
  </details>

      <details class="accordion">
    <summary class="accordion-header">
      <h3>Collector's Licence</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        A collector's licence is for anyone who wants to act as a <strong><em>mobile collector</em></strong> of scrap metal in Sheffield. 
        </br>The licence allows the collection of any approrpiate scrap metal - both commercial and domestic.
      </p>
      <p>
        A Sheffield collector's license does not permit the holder to collect from any other local authority area.
        Customer's must obtain additional collector's licenses from any local authority areas they want to collect in.
      </p>
      <p>
        A collector's licence does not authorise the holder to have a fixed scrap metal site in any area.
      </p>
      <p>
        Once obtained, the licence must be displayed so it can easily be read from outside the vehicle used for collecting scrap metal. 
      </p>
      <p>
        Licences are <strong>valid for three years</strong - holders are responsible for renewing their licence in good time before it expires.
      </p>

      <h4>Costs</h4>
        <p>
          A fee is payable for a <strong>new collector's licence</strong> or to <strong>renew</strong> an existing collector's licence.
        </p>
        <p>
          A fee is also charged for a <strong>copy</strong> of a licence. 
        </p>
        <p>
          Current fees can be found on the Sheffield City Council website
          <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/scrap-metal-dealers-licence" target="_blank" rel="noopener noreferrer">
          Scrap metal dealers licence | Sheffield City Council</a>
        </p>
    </div>
  </details>

      <details class="accordion">
    <summary class="accordion-header">
      <h3>How to Apply</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        A link to the application form can be found on the website. This is available and submitted as a digital copy through a <strong>gov.uk</strong> site. 
        A paper application can be found on the council website and can be submitted by post.
      </p>
      <p>
        As well as the application form, applicants must also submit:
      </p>
        <ul>
          <li>application fee</li>
          <li>basic DBS check - dated within 1 month of application - for the applicant and all site managers</li>
          <li>proof of identity and address, as detailed in the application</li>
        </ul>
      <p>
        Customers may also need to complete a <em>Tax Check</em>. This applies to customers who are renewing a licence, applying for a new licence after a recent licence has expired, 
        or applying for a new licence in Sheffield if they also hold a current licence with a different Local Authority.  
      </p>
    </div>
  </details>

  <details class="accordion">
    <summary class="accordion-header">
      <h3>Next Steps After Application</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        There is a 28 day consultation period on each application. During this time the council with consult with various other authorities to determine suitability.
        This includes the Environment Agency and South Yorkshire Police.
      </p>
      <p>
        If there are any objections to an application, the customer will be notified in writing and invited to attend a licensing committee.
      </p>
      <p>
        If there are no issues or objections, the licence will be issued as soon as reasonably possible after the 28 day consultation period ends.
      </p>
      <p>
        Customers <strong>must not start operating</strong> until they have received confirmation their licence has been granted - operating without a valid licence is an offence.
      </p>
    </div>
  </details>

      <details class="accordion">
    <summary class="accordion-header">
      <h3>Making Changes to a Licence</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Customers need to <strong>apply to change</strong> their scrap metal dealers licence if they want to:
      </p>
        <ul>
          <li>change a licence from a site licence to a collectors licence (or vice versa)</li>
          <li>change the name of the licensee (not a transfer)</li>
          <li>add or change sites on a site licence</li>
          <li>change site manager</li>
        </ul>
      <p>
        If the changes go beyond this, advise the customer they will need to apply for a new licence.
      </p>

      <p>
        Further details can be found here: 
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/change-scrap-metal-dealers-licence" target="_blank" rel="noopener noreferrer">
        Change a scrap metal dealers licence | Sheffield City Council</a>
      </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Change%20a%20scrap%20metal%20dealers%20licence\`
        "
      >
            Send link to review further information
    </button>

    </div>
  </details>

  `,
 
  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "scrap_metal_information_provided" },
  {
    type: "Information",
    keywords: [
      "scrap",
      "metal",
      "licence",
      "site",
      "sites",
      "collector",
      "collectors",
      "collect",
      "collection",
      "scrp",
      "metl",
      "colelct",
      "collecter",
    ],
    categories: ["Business", "General Licensing"]
  },
  { date: "02/09/2026", name: "Liz Taster" }
);


const secondHandDealerReg = new ContentBusiness(
  "secondHandDealerReg",
  "Second Hand Dealer Registration",
  "Details of registration required for dealers of second hand goods.",
  `
    <p>
      Any person who deals in second hand goods as a business must register with the council. 
      Every business registered must keep a log of all transactions which can be inspected by the Police.
    </p>
    <p>
      A registration fee is payable and registration lasts for <strong>3 years</strong>. Customers need to re-apply after 3 years. Current fees can be found on the Sheffield City Council website.
    </p>
    <p>
      Customers wanting to apply need to complete and submit the application form. 
      Applications are normally processed within 14 days of being received.
    <p>
    <p>
      Once granted, registration certificates should be displayed at the premises.
    </p>
    <p>
      Full details and a link to the application form can be found here:
      <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/second-hand-dealer-registration" target="_blank" rel="noopener noreferrer">
      Second hand dealer registration | Sheffield City Council</a>
    </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Second%20hand%20dealer%20registration\`
        "
      >
            Send link to review further information
    </button>
 
    <details class="accordion">
    <summary class="accordion-header">
      <h3>Exemptions from Registration</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>Persons in the following categories do not need to register:</p>
        <ul>
          <li>a person who is registered as a scrap metal dealer</li>
          <li>a person engaged in business as a dealer in waste paper, cardboard, textiles or plastics in bulk</li>
          <li>a person engaged supplying new unused goods and to which the supply of second hand or used goods is merely incidental</li>
          <li>any person engaged in a business carried on by a group organisation or body which is registered as a charity</li>
          <li>a person engaged in the business either of financing the acquisition of goods by means of hire purchase agreements, 
              conditional sale agreements or credit sale agreements</li>
          <li>the holder of a licence issued under section 22 of the Consumer Credit Act 1974, who does not need such a licence because of section 21</li>
        </ul>
    </div>
  </details>
 
  `,
 
  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "charity_collections_information_provided" },
  {
    type: "Information",
    keywords: [
      "secondhand",
      "second",
      "hand",
      "dealer",
      "registration",
      "register",
      "secndhand",
      "secnd"
    ],
    categories: ["Business", "General Licensing"]
  },
  { date: "03/09/2026", name: "Liz Taster" }
);

const sexShopSexCinemaLicence = new ContentBusiness(
  "sexShopSexCinemaLicence",
  "Sex Shop and Sex Cinema Licence",
  "Details of how to apply for a sex shop or sex cinema licence and what this type of licence covers.",
  `
    <p>
      Residents or businesses must apply for a licence if they want to operate a sex shop or sex cinema in Sheffield. 
    </p>

    <p>
      This type of licence covers:
    </p>
      <ul>
        <li>Sex shops - premises which consists to a significant degree of selling, hiring, exchanging, lending, displaying or demonstrating sex articles</li>
        <li>Sex cinemas - premises used to a significant degree for showing films which are concerned primarily with, or relate to, 
        or are intended to stimulate or encourage sexual activity.</li>
      </ul>
    <p>
      This type of license <strong>does not cover sexual entertainment venues</strong> (such as a lap dancing or pole dancing club) - these require a different licence.
      Please instead refer to information about <em>sexual entertainment venue licences</em>.
    </p>

    <p>
      Full details and a link to the application form can be found here:
      <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/sex-shop-sex-cinema-licence" target="_blank" rel="noopener noreferrer">
      Sex shop and sex cinema licence | Sheffield City Council</a>
    </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Sex%20shop%20and%20sex%20cinema%20licence\`
        "
      >
            Send link to review further information
    </button>

    <p>
      If granted, licence holders must comply with any conditions attached to the licence. 
      Conditions may relate to:
    </p>
    <ul>
      <li>Opening hours</li>
      <li>Shop displays</li>
      <li>Advertising</li>
      <li>The visibility of the interior of the premises from outside</li>
    </ul>
    
    <p>
      A licence can be issued for <strong>up to 1 year</strong>.
      It is the licence holder's responsibility to ensure a licence is renewed before it expires.
    </p>
  
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Costs</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>Fees apply for:</p>
      <ul>
        <li><strong>new applications</strong></li>
        <li><strong>licence renewals</strong></li>
        <li><strong>licence transfers</strong></li>
        <li><strong>changes to an existing licence</strong></li>
      </ul>
      <p>
        Different fees apply depending on the type of application being made.
      </p>
      <p>
        Details of all current fees can be found on the Sheffield City Council website:
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/sex-shop-sex-cinema-licence" target="_blank" rel="noopener noreferrer">
        Sex shop and sex cinema licence | Sheffield City Council</a>
      </p>
    </div>
  </details>

  <details class="accordion">
    <summary class="accordion-header">
      <h3>How to Apply</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Customers can apply online or can download an application form and submit this in the post.
      </p>
      <p>
        The applicant needs to submit:
      </p>
        <ul>
          <li>a <strong>completed application form</strong> - this includes personal details, including details of any criminal convictions</li>
          <li>a <strong>plan of the premises</strong></li>
          <li>any further documents as required in the application form (determined by the applicant and premises details)</li>
          <li><strong>evidence of advertising your application</strong> - the applicant needs to advertise your application in the local press 
          <strong>within 7 days</strong> of submitting it to us and display a notice outside the premises for 21 days.</li>
        </ul>
      </p>
      <p>
        If applying <em>by post</em>, the applicant must also submit <em>a signed privacy statement</em>, and they must <em>notify the Police of their application</em>
        (this is done automatically if the application is made online).
      </p>
      <p>
        Full details and a link to the application form can be found here:
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/sex-shop-sex-cinema-licence" target="_blank" rel="noopener noreferrer">
        Sex shop and sex cinema licence | Sheffield City Council</a>
      </p>
	
    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Sex%20shop%20and%20sex%20cinema%20licence\`
        "
      >
            Send link to review further information
    </button>

    </div>
  </details>

  <details class="accordion">
    <summary class="accordion-header">
      <h3>What Happens After Application</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Once the Council has received an application there is a 28 day consultation period where we will consult with 
        South Yorkshire Police and wait for any comments on or objections to the application.
      </p>
      <p>
        If no comments or objections are raised during this period, the application will be granted and the licence will be issued.
      </p>
      <p>
        If objections are received within the consultation period a public hearing must be held to determine the application.
        The public hearing will generally be held within 20 working days after the last date for comments.
      </p>
       <p>
        Customers <strong>must not start operating</strong> until they have received confirmation their licence has been granted.
      </p>
    </div>
  </details>
 
  `,
 
  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "sex_shop_licence_information_provided" },
  {
    type: "Information",
    keywords: [
      "sex",
      "shop",
      "cinema",
      "sexual"
    ],
    categories: ["Business", "General Licensing"]
  },
  { date: "10/09/2026", name: "Liz Taster" }
);


const sexualEntertainmentVenueLicence = new ContentBusiness(
  "sexualEntertainmentVenueLicence",
  "Sexual Entertainment Venue Licence",
  "Information on sexual entertainment venue licences and how to apply.",
  `
 
    <p>
      Sexual entertainment venues are defined as “any premises at which relevant entertainment is provided 
      before a live audience for the financial gain of the organiser or the entertainer”. 
      </br>'Relevant entertainement' refers to lap dancing, pole dancing, strip shows, etc.
    </p>

    <p>
      Full details of the types of establishment, and details of how to apply can be found here:
      <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/gambling-entertainment-and-temporary-events/sexual-entertainment" target="_blank" rel="noopener noreferrer">
      Sexual entertainment venue licences | Sheffield City Council</a>
    </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Sexual%20entertainment%20venue%20licences\`
        "
      >
            Send link to review further information
    </button>


  <details class="accordion">
    <summary class="accordion-header">
      <h3>How to Apply</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Guidance on making an application, and detailed information on all areas of the application process, are provided in the Sex Establishment Policy, 
        available on the website.
      </p>
      <p>
        A fee is payable to apply for or renew a licence. Current fees can be found on the Sheffield City Council website.
      </p>
      <p>
        To request an application pack, please get in touch with the licensing team.
      </p> 
      <p>
        Applicants are required to submit a copy of their application to South Yorkshire Police within 7 days of sending their application to the Council.
      </p>
      <p>
        Further details, including the Sex Establishment Policy, can be found here:
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/gambling-entertainment-and-temporary-events/sexual-entertainment" target="_blank" rel="noopener noreferrer">
        Sexual entertainment venue licences | Sheffield City Council</a>
      </p>
	
    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Sexual%20entertainment%20venue%20licences\`
        "
      >
            Send link to review further information
    </button>

    </div>
  </details>

 
  <details class="accordion">
    <summary class="accordion-header">
      <h3>What Happens After Application</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Once the Council has received an application there is a 28 day consultation period where we will consult with 
        South Yorkshire Police and wait for any objections to the application.
      </p>
      <p>
        If a valid objection is received, a Licensing Committee will hold a meeting to determine the application.
      </p>
       <p>
        Customers <strong>must not start operating</strong> until they have received confirmation a licence has been granted.
      </p>
    </div>
  </details>
 
  `,
 
  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "sexual_entertainment_licence_information_provided" },
  {
    type: "Information",
    keywords: [
      "sex",
      "sexual",
      "entertainment",
      "pole dancing",
      "lap dancing",
      "club",
      "venue",
      "strip",
      "stripper",
      "show",
    ],
    categories: ["Business", "General Licensing"]
  },
  { date: "10/09/2026", name: "Liz Taster" }
);


const skinPiercingRegistration = new ContentBusiness(
  "skinPiercingRegistration",
  "Skin Piercing Registration",
  "Details of the application process, fees and requirements for skin piercing activities.",
  `
    <p>
      Any person working in one of the below forms of skin piercing must be registered with the council:
    </p>
      <ul>
        <li>tattooing</li>
        <li>electrolysis</li>
        <li>acupuncture</li>
        <li>semi-permanent skin colouring/makeup</li>
        <li>ear piercing</li>
      </ul>

    <p>
      Both the <strong>premises</strong> and the <strong>person(s)</strong> carrying out skin piercing need to be registered.
    </p>

    <p>
      Application <strong>costs</strong> vary depending on the type of registration or change required. Please check the council website for current fees and charges to:
    </p>
    <ul>
      <li>Register a <strong>premises</strong></li>
      <li>Register an <strong>individual</strong> operator</li>
      <li><strong>Add or remove an operator</strong> from a premises</li>
    </ul>

    <p>
      Full details, including details of the relevant byelaws, and relevant application forms can be found here:
      <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/other-business-licences-and-certificates/skin-piercing-registration" target="_blank" rel="noopener noreferrer">
      Skin piercing registration | Sheffield City Council</a>
    </p>
	
    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Skin%20piercing%20registration\`
        "
      >
            Send link to review further information
    </button>
 
    <details class="accordion">
    <summary class="accordion-header">
      <h3>How to Apply</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Customers can apply online or can download an application form and submit this in the post.
      </p>
      <p>
        Different details are required depending on the type of application - premises, individual or amendment.
      </p>
      <p>The applicant needs to provide:</p>
      <ul>
        <li>A completed application</li>
        <li>The required fee or payment reference</li>
        <li>A signed privacy statement if applying by post</li>
      </ul>
      <p>
        Details of both routes of application can be found here: 
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/other-business-licences-and-certificates/skin-piercing-registration" target="_blank" rel="noopener noreferrer">
        Skin piercing registration | Sheffield City Council</a>
      </p>

        <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Skin%20piercing%20registration\`
        "
      >
            Send link to review further information
    </button>

      <br>
      <p>
        The follow link can be used to <strong>apply online to register premises or an operator</strong>:
        <a href="https://www.gov.uk/apply-for-a-licence/tattooists-piercing-and-electrolysis-licence/sheffield/apply-1" target="_blank" rel="noopener noreferrer">
          Apply for Skin Piercing Registration
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Apply%20for%20skin%20piercing%20registration\`
        "
      >
        Send link to review further information
      </button>

      <p>
        The follow link can be used to <strong>apply online to change an existing registration</strong>, including adding or removing an operator:
        <a href="https://www.gov.uk/apply-for-a-licence/tattooists-piercing-and-electrolysis-licence/sheffield/change-1" target="_blank" rel="noopener noreferrer">
          Change a Skin Piercing Registration
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Change%20a%20skin%20piercing%20registration\`
        "
      >
        Send link to review further information
      </button>
    </div>
  </details>
  	

  <details class="accordion">
    <summary class="accordion-header">
      <h3>Next Steps After Application</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Once we have received an application, the premises will be inspected within 28 days by the Health Protection Service to ensure that 
        our skin piercing byelaws and health and safety requirements are being complied with.
      </p>
      <p>
        If the premises meet the required standards, a registration certificate will be issued. 
        If there are issues with an application, the customer will be notified as soon as possible to resolve them.
      </p>
      <p>
        A business or individual must not operate in any skin piercing capacity until they have received their registration certificate.
      </p>
    </div>
  </details>


  <h3>Key Information</h3>
  <ul>
    <li>Both the premises and each person carrying out treatments must be registered</li>
    <li>Acupuncture must be registered separately from other skin piercing activities</li>
    <li>The premises will normally be inspected within 28 days</li>
    <li>Registration must be confirmed before treatments are provided</li>
  </ul>
 
  `,
 
  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "skin_piercing_information_provided" },
  {
    type: "Information",
    keywords: [
      "registration",
      "licence",
      "skin",
      "piercing",
      "tattoo",
      "tattooing",
      "tattoos",
      "electrolysis",
      "acupuncture",
      "semi-permanent",
      "make up",
      "makeup",
      "make-up",
      "ear",
      "premises",
      "operator",
      "inspection",
      "tatoo",
      "electrolisis",
      "accupuncture",
      "acupunture",
      "piecing",
      "peircing",
      "peercing",
      "license",
      "operater",
    ],
    categories: ["Business", "General Licensing"]
  },
  { date: "07/10/2026", name: "Liz Taster" }
);


const smallSocietyLotteries = new ContentBusiness(
  "smallSocietyLotteries",
  "Small Society Lotteries",
  "Details of eligibility and how to register to run small society lotteries in Sheffield.",
  `
    <p>
      Any non-commercial society that wants to run a small lottery, raffle, prize draw, or similar fundraising activity 
      must register with Sheffield City Council before doing so.
    </p>
    <p>
      The lottery must be run to raise money for the society's 
      purposes and not for private gain.
    </p>

    <p>
      <strong>Fees</strong> apply for both the initial registration and annual renewal. Please check the council website for current fees and charges.
    </p>

    <p>
      Full details and an online application form can be found here:
      <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/small-society-lotteries" target="_blank" rel="noopener noreferrer">
      Small society lotteries | Sheffield City Council</a>
    </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Small%20society%20lotteries\`
        "
      >
            Send link to review further information
    </button>
 

    <details class="accordion">
    <summary class="accordion-header">
      <h3>Eligible Societies</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        A society must be non-commercial and established for one of the following purposes:
      </p>
      <ul>
        <li>Charitable purposes</li>
        <li>Supporting or enabling participation in sport, athletics, or cultural activities</li>
        <li>Other non-commercial purposes that are not for private gain</li>
      </ul>
    </div>
  </details>

  <details class="accordion">
    <summary class="accordion-header">
      <h3>Lottery Rules and Limits</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        To qualify as a small society lottery:
      </p>
        <ul>
          <li>Every ticket must be sold at the <strong>same price</strong> and contain specified information about the lottery and promoter</li>
          <li>Tickets may only be sold <strong><em>by</em></strong> people aged 16 or over, and <strong><em>to</em></strong> people aged 16 or over</li>
          <li>At least <strong>20%</strong> of proceeds must be applied to the society's purposes</li>
          <li>Proceeds from a <strong>single lottery</strong> must not exceed <strong>£20,000</strong></li>
          <li>Total proceeds from <strong>all lotteries in a calendar year</strong> must not exceed <strong>£250,000</strong></li>
          <li>The <strong>maximum prize value</strong> is <strong>£25,000</strong></li>
        </ul>
      <p>
        After each lottery, the society must <strong>submit a return</strong> to the local authority <strong>within three 
        months</strong> of the final draw date.
      </p>
      <p>
        A return can be submitted online at the following link: 
        <a href="https://www.sheffield.gov.uk/utilities/form/business/licensing/submit-small-society-lottery-draw-return-start" target="_blank" 
        rel="noopener noreferrer">File a return for a non-commercial society lottery draw | Sheffield City Council</a>
      </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=File%20a%20return%20for%20a%20non-commercial%20society%20lottery%20draw\`
        "
      >
            Send link to review further information
    </button>

    </div>
  </details>

  <details class="accordion">
    <summary class="accordion-header">
      <h3>How to Apply</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Customers can submit an application to register a non-commercial society lottery <strong>by email</strong> or <strong>in the post</strong>.
      </p>
      <p>
        The application must be made by someone authorised to act on behalf of the society.
      </p>
      <p>
        The application form requires the following details to be provided:
      </p>
        <ul>
          <li>name and address of the society</li>
          <li>the society's aims, objectives, and purposes</li> 
          <li>the society's charity registration number (if applicable)</li>
          <li>details of the person making the application</li>
          <li>a correspondence address and phone number</li>
        </ul>
    <p>
      A downloadable copy of the application form can be found here:
      <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/small-society-lotteries" target="_blank" rel="noopener noreferrer">
      Small society lotteries | Sheffield City Council</a>
    </p>
	
    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Small%20society%20lotteries\`
        "
      >
            Send link to review further information
    </button>

    </div>
  </details>

  <details class="accordion">
    <summary class="accordion-header">
      <h3>Next Steps After Application</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        On receipt of an application the council will contact the applicant to take payment.
      </p>
      <p>
        Once payment has been made, the application is checked for compliance and referred to the police for checks.
      </p>
      <p>
        Where there are no issues the Council will issue a permit as soon as possible - 
        we aim to process applications within 28 days.
      </p>
      <p>
        If there are any issues the applicant will be notified and invited to attend a meeting of the Licensing Committee 
        where the application will be discussed.
      </p>
      <p>
        Applicants must wait until they have received their registration certificate before holding a lottery.
      </p>
      <p>
        Details of the reasons an application may be refused can be found here:
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/small-society-lotteries" target="_blank" rel="noopener noreferrer">
        Small society lotteries | Sheffield City Council</a>
      </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Small%20society%20lotteries\`
        "
      >
            Send link to review further information
    </button>

    </div>
  </details>
 
  `,
 
  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "charity_collections_information_provided" },
  {
    type: "Information",
    keywords: [
      "small",
      "society",
      "lottery",
      "lotteries",
      "letteries",
      "loteries",
      "lotterys",
    ],
    categories: ["Business", "General Licensing"]
  },
  { date: "03/09/2026", name: "Liz Taster" }
);


const streetCollectionPermit = new ContentBusiness(
  "streetCollectionPermit",
  "Street Collection Permit",
  "Details of how to apply for a permit to carry out a charity street collection.",
  `
    <p>
      A street collection permit is required for anyone wishing to collect money or sell items for charitable purposes in a street or other public place within Sheffield.
    </p>
    <p>
      This includes collections in areas such as shopping precincts, public walkways, shop doorways and car parks, as well as on roads and streets.
    </p>
    <p>
      A permit is generally not required where items are being sold as part of a business and no charitable donation is being promoted from the proceeds. 
    </p>
    <p>
      There is no fee or charge for a street collection permit.
    </p>

    <p>
      Further information and a link to the online application form can be found here:
      <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/street-collection-permit" target="_blank" rel="noopener noreferrer">
      ⁠Street collection permit | Sheffield City Council</a>
    </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=⁠Street%20collection%20permit\`
        "
      >
            Send link to review further information
    </button>
 

    <details class="accordion">
    <summary class="accordion-header">
      <h3>How to Apply</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Customers can apply online or can download an application form and submit this in the post.
      </p>
      <p>
        Applications must be made <strong>at least 28 days before the proposed collection date</strong>.
      </p>
      <p>
        The application form requires details to be provided for:
      </p>
        <ul>
          <li>the applicant</li>
          <li>the charity or fund the collection is to benefit</li> 
          <li>the proposed collection - including the time, date and location</li>
        </ul>
      <p>
        A letter of authority from the charity or fund the collection benefits must also be included with the application.
      </p>
      <p>
        Details of both routes of application can be found here:
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/street-collection-permit" target="_blank" rel="noopener noreferrer">
      ⁠   Street collection permit | Sheffield City Council</a>
      </p>
	
    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=⁠Street%20collection%20permit\`
        "
      >
            Send link to review further information
    </button>

      <p>
        Charities who wish to collect Direct Debit details in the City Centre need to email 
        <a href="mailto:citycentre.management@sheffield.gov.uk">citycentre.management@sheffield.gov.uk</a> 
        to request permission, instead of following the above application process. 
      </p>
    </div>
  </details>


    <details class="accordion">
    <summary class="accordion-header">
      <h3>Next Steps After Application</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        On receipt of your application we will consult with South Yorkshire Police and make such other enquiries as we think fit.
      </p>
      <p>
        Things we will consider include:
      </p>
        <ul>
          <li>any public inconvenience</li>
          <li>other collections taking place - our policy to allow only one collection in a location at any one time</li>
          <li>the amount of money to be given to charity against the likely proceeds of the collection</li>
          <li>any convictions of the organiser</li>
        </ul>
      <p>
        Where there are no issues we will issue you a permit as soon as possible.
      </p>
      <p>
        If there are any issues, a public hearing will be held to determine the application - the applicant will be notified when this will be held.
      </p>
      <p>
        Applicants must wait until they have received their permit before carrying out a collection.
        Carrying out a charitable street collection without the required licence or permit may result in enforcement action.
      </p>
    </div>
  </details>
 
  `,
 
  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "charity_collections_information_provided" },
  {
    type: "Information",
    keywords: [
      "street",
      "collection",
      "collect",
      "permit",
      "charity",
      "colelction"
    ],
    categories: ["Business", "General Licensing"]
  },
  { date: "03/09/2026", name: "Liz Taster" }
);


const streetPartyLicences = new ContentBusiness(
  "streetPartyLicences",
  "Street Party Licences",
  "Information about the definition of a street party and the requirements to host one, including applying for a road closure notification.",
  `
    <h3>What is a Street Party?</h3>
    <p>We define an event as a street party if:</p>
    <ul>
      <li>it is self-organised by the local residents</li>
      <li>it is for residents/neighbours only</li>
      <li>any publicity is only to residents</li>
      <li>music is incidental and no selling is involved</li>
    </ul>

    <p>
      Where these criteria apply, no licences are normally necessary and no formal risk assessment is needed.
    </p>

    <h3>What is Needed from the Council?</h3>
    <p>
      Typically a street party will involve closing a street. 
      To do this, a customer needs to complete a <strong><em>road closure application</em></strong> as soon as possible before the event is due to take place.  
      the council needs at least <strong>2 weeks</strong> to process these applications.
    </p>
    <p>
      Further information and the road closure application form can be found here:
      <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/street-party-licences" target="_blank" rel="noopener noreferrer">
      Street party licences | Sheffield City Council</a>
    </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Street%20party%20licences\`
        "
      >
            Send link to review further information
    </button>
 

    <details class="accordion">
    <summary class="accordion-header">
      <h3>When a Temporary Event Notice is Needed</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        In some scenarios a Temporary Event Notice may also be required - this is a separate application for which there is a small charge.
      </p>
      <p>
        A Temporary Event notice may be needed if any of the following are happening as part of the street party:
      </p>
        <ul>
          <li>holding live performances, film screenings or dancing</li>
          <li>playing live or pre-recorded music for entertainment purposes</li>
          <li>selling alcohol</li>
          <li>holding a raffle</li>
          <li>selling food and hot drinks between 11pm and 5am</li>
        </ul>
      <p> 
        Information about Temporary Event Notices can be found here:
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/temporary-event-notice" target="_blank" rel="noopener noreferrer">
        Apply for a Temporary Event Notice | Sheffield City Council</a>
      </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Apply%20for%20a%20Temporary%20Event%20Notice\`
        "
      >
            Send link to review further information
    </button>

    </div>
  </details>
 
  `,
 
  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "temporary_events_notice_information_provided" },
  {
    type: "Information",
    keywords: [
      "street",
      "party",
      "road",
      "closure",
    ],
    categories: ["Business", "General Licensing"]
  },
  { date: "04/09/2026", name: "Liz Taster" }
);


const streetTradingConsent = new ContentBusiness(
  "streetTradingConsent",
  "Street Trading Consent",
  "Guidance on street trading consent, including scenarios where it is needed, how to apply, and costs.",
  `
    <p>
      All streets within the Sheffield city boundary are designated 'consent streets' and traders require consent from the Council to trade there.
    </p>
    <p>The Council can issue the following kinds of street trading consents:</p>
      <ul>
        <li>static pitch trading</li>
        <li>mobile ice cream trading</li>
        <li>mobile fruit and vegetables trading</li>
        <li>school trading</li>
        <li>football grounds trading</li>
    <p>
      Each consent will be subject to a set of standard conditions, and possibly additional conditions for that type of consent.
    </p>
    <p>
      Further details can be found in the sections below, along with links to the relevant Council web pages with full details.
    </p>
    <p>
      <em>Please note:</em> Street trading is now prohibited in the City Centre - this area is now covered by Markets. 
      To make enquires regarding trading in the City Centre, ask customers to email:
      <a href="mailto:marketsstreettrading@sheffield.gov.uk">marketsstreettrading@sheffield.gov.uk</a>
    </p>
 

  <details class="accordion">
    <summary class="accordion-header">
      <h3>Football ground street trading consent</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Street trading is restricted around Sheffield’s football grounds. 
        Consent is needed for traders to sell football memorabilia or food and drinks within an 800 metre radius of either stadium.
      </p>
      <p>
        Traders need to follow the Council's street stall trading criteria in order for consent to be granted.
        The number of traders granted consent is limited around each stadium. 
        Any additional applications above these limits will be considered by the licensing committee.
      </p>
      <p>
        Consent allows traders to operate at all first team home fixtures, friendlies and internationals at the following times:
      </p>
        <ul>
          <li>4 hours before the match</li>
          <li>during the match</li>
          <li>up to 1 hour after the match</li>
        </ul>
      <p>
        Traders need to apply for short term consent to operate at any other times, e.g. for beam back or non-football events.
      </p>
      <p>
        Traders can apply online or can download an application form and submit this in the post.
      </p>
      <p>
        Different fees apply for <strong>hot and cold food and drinks</strong> consents and <strong>memorabilia</strong> consents. Current fees can be found on the Sheffield City Council website.
      </p>
      <p>
        Traders can apply online or can download an application form and submit this in the post.
      </p>
      <p>
        Further information is available here - including street stall trading criteria and application forms:
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/street-trading-licenses/football-ground-street-traders-consent" target="_blank" rel="noopener noreferrer">
        Football ground street trader consent | Sheffield City Council</a>
      </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Football%20ground%20street%20trader%20consent\`
        "
      >
            Send link to review further information
    </button>

    </div>
  </details>


  <details class="accordion">
    <summary class="accordion-header">
      <h3>Mobile street trading (fruit and vegetables)</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Council consent is required to operate a mobile fruit and vegetable business (van) in Sheffield.
      </p>
      <p>
        Traders can apply to trade in up to 5 different areas in Sheffield with each consent. 
        The licensing committee may restrict the number of traders in a particular area.
      </p>
      <p>
        A fee is payable for a new consent or to renew an existing consent. Current fees can be found on the Sheffield City Council website.
      </p>
      <p>
        Traders can apply online or can download an application form and submit this in the post.
      </p>
      <p>
        Further information is available here - including stall criteria, trading rules and restrictions, and application forms:
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/street-trading-licenses/mobile-trading-fruit-veg" target="_blank" rel="noopener noreferrer">
        Mobile fruit and vegetable street trader consent | Sheffield City Council</a>
      </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Mobile%20fruit%20and%20vegetable%20street%20trader%20consent\`
        "
      >
            Send link to review further information
    </button>

    </div>
  </details>


  <details class="accordion">
    <summary class="accordion-header">
      <h3>Mobile street trading (ice cream)</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Traders need Council consent to operate a mobile ice cream van business.
      </p>
      <p>
        Ice cream vans can trade in most places in Sheffield (outside the City Centre) from 9am-7pm, as long as they move from site to site. 
        There are some restrictions, full details of which can be found on the website.
      </p>
      <p>
        Ice-cream vehicles will be inspected prior to issuing a consent to ensure they comply with our criteria.
      </p>
      <p>
        A separate permit is needed to trade outside a school - see 'school street trading' below.
      </p>
      <p>
        A fee is payable for a new consent or to renew an existing consent. Current fees can be found on the Sheffield City Council website.
      </p>
      <p>
        Traders can apply online or can download an application form and submit this in the post.
      </p>
      <p>
        Further information is available here - including details of where ice-cream traders can and can't trade, street stall critiera, and application forms:
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/street-trading-licenses/mobile-trading-ice-cream" target="_blank" rel="noopener noreferrer">
        Mobile ice cream street trader consent | Sheffield City Council</a>
      </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Mobile%20ice%20cream%20street%20trader%20consent\`
        "
      >
            Send link to review further information
    </button>

    </div>
  </details>


  <details class="accordion">
    <summary class="accordion-header">
      <h3>School street trading consent</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Council consent is needed to sell ice cream outside or near a school from Monday to Friday during school term times.
      </p>
      <p>
        A trader must hold a valid ice cream mobile street trading consent prior to making an application for a school street trading consent (see above).
      </p>
      <p>
        A school street trading consent allows trade from <strong>midday until 2pm</strong>, and from <strong>3pm until 4:30pm</strong>.
      </p>
      <p>
        A fee is payable for a new consent or to renew an existing consent. Current fees can be found on the Sheffield City Council website.
      </p>
      <p>
        Traders can apply online or can download an application form and submit this in the post.
      </p> 
      <p>
        Further information is available here - including street stall criteria and application forms:
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/street-trading-licenses/school-street-trading-consent" target="_blank" rel="noopener noreferrer">
        School street trading consent | Sheffield City Council</a>
      </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=School%20street%20trading%20consent\`
        "
      >
            Send link to review further information
    </button>

    </div>
  </details>


  <details class="accordion">
    <summary class="accordion-header">
      <h3>Static pitch street trading</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Traders need a consent from the Council to carry out street trading on the same site for more than 20 minutes.
      </p>
      <p>
        Traders need to identify the area (pitch) they will be trading in.
        Pitches are usually very specific and a detailed plan must be submitted as part of an application.
      </p>
      <p>
        Consent will be given to trade on that pitch only. 
        If a trader wants to move around various parts of the city, they need to apply for mobile street trading consent.
      </p>
      <p>
        All stalls need to follow the Council's street stall trading criteria in order for consent to be granted.
        These requirements can be found on the website.
      </p>
      <p>
        The cost of a static trading consent depends on what is being traded, how often, 
        when and where it is traded. The total fee will be confirmed once the council has 
        made a decision on the application. An application fee is payable to cover the costs 
        of processing the application. Current fees can be found on the Sheffield City Council 
        website.
      </p>
      <p>
        Applicants need to speak to our Highways and Planning Departments before submitting applications to discuss any issues they may have with the location 
        and if any permissions will be needed from them to operate there.
      </p>
      <p>
        Traders can apply online or can download an application form and submit this in the post.
      </p>
      <p>
        Further information is available here:
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/street-trading-licenses/static-pitch-street-trading" target="_blank" rel="noopener noreferrer">
        Static pitch street trading consent | Sheffield City Council</a>
      </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Static%20pitch%20street%20trading%20consent\`
        "
      >
            Send link to review further information
    </button>

    </div>
  </details>


  <details class="accordion">
    <summary class="accordion-header">
      <h3>Apply to change (vary) a street trading consent</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Once a consent has been granted it is possible to make some changes to this for a fee.
      </p>
      <p>
        The <strong>cost<strong> depends on the type of change required:
      </p>
      <ul>
        <li>A fee is payable for a <strong>minor variation</strong>.</li>
        <li>A fee is payable to <strong>change or vary a consent</strong>.</li>
        <li>Some changes will not be considered a variation, and a <strong>new application</strong> will need to be made. The applicable fee will depend on the type of consent being applied for.</li>
      </ul>
      <p>
        Current fees can be found on the Sheffield City Council website.
      </p>
      <p>
      <p>
        Traders can apply online or can download an application form and submit this in the post.
      </p>
        Further information can be found here - including what variations fall into which category, and application forms:
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/street-trading-licenses/change-vary-street-trading-consent" target="_blank" rel="noopener noreferrer">
        Make a change or variation to your street trading consent | Sheffield City Council</a>
      </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Make%20a%20change%20to%20your%20street%20trading%20consent\`
        "
      >
            Send link to review further information
    </button>

    </div>
  </details>


  <details class="accordion">
    <summary class="accordion-header">
      <h3>Apply for badges for street trading assistants</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Any person who is working on a street trading pitch must wear an identification badge issued by Sheffield City Council.
      </p>
      <p>
        Assistants may not commence work until issued with the appropriate identification badge.
      </p>
      <p>
        All badges expire at the end of March and traders will need to apply to renew them.
      </p>
      <p>
        A fee is payable for a <strong>new</strong> badge, to <strong>renew</strong> a badge, 
        or for a <strong>replacement</strong> badge. Different fees may apply depending on the 
        type of application. Current fees can be found on the Sheffield City Council website.
      </p>
      <p>
        Further information and a link to apply for badges is available here:
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/street-trading-licenses/street-trading-consent-badges" target="_blank" rel="noopener noreferrer">
        Badges for street trading consent holders and assistants | Sheffield City Council</a>
      </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Badges%20for%20street%20trading%20assistants\`
        "
      >
            Send link to review further information
    </button>

    </div>
  </details>
 
  `,
 
  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "street_trader_consent_information_provided" },
  {
    type: "Information",
    keywords: [
      "street",
      "trader",
      "consent",
      "trading",
      "trade",
      "stall",
      "van",
      "mobile",
      "ice-cream",
      "ice",
      "cream",
      "fruit",
      "fruits",
      "vegetable",
      "vegetables",
      "football",
      "stadium",
      "trade",
      "school",
      "pitch",
    ],
    categories: ["Business", "General Licensing"]
  },
  { date: "10/09/2026", name: "Liz Taster" }
);


const temporaryEventNotice = new ContentBusiness(
  "temporaryEventNotice",
  "Temporary Event Notice",
  "Details of when a Temporary Event Notice is needed and how to apply for one.",
  `
  <p>
    A Temporary Event Notice (TEN) enables someone to legally host short-term events involving alcohol and entertainment.
    A TEN is needed for one-off events and occasions that involve alcohol, entertainment or late night refreshment; 
    or for events not covered by an existing licence.
  </p>

  <p>
    A TEN application must be submitted 10 clear working days before the day of the event.
    </br> A TEN application submitted between 5-9 working days before the day of the event is considered a 'late temporary event notice'.
    </br> A TEN application cannot be submitted with fewer than 5 clear working days before the event.
  </p>

  <p>
    Anyone over the age of 18 can apply for a TEN.
    </br><strong>Personal licence holders</strong> may apply for <strong>up to 50</strong> TENs a year (or 10 late TENs).
    </br><strong>Individuals</strong> without a personal licence may apply for <strong>up to 5</strong> TENs a year (or 2 late TENs).
  </p>
  <p>
    The person who applies for the notice will be accountable for the whole event.
  </p>

  <p>
    A fee is payable to apply for a Temporary Event Notice. Current fees can be found on the Sheffield City Council website.
  </p>

  <p>
    Temporary Event Notices are limited to:
  </p>
    <ul>
      <li>a <strong>maximum capacity of 499 people</strong> at any one time, including attendees, staff and performers</li>
      <li>events lasting <strong>less than 7 days</strong> (168 hours)</li>
      <li>a minimum of 24 hours between Temporary Event Notices on the same premises</li>
      <li>a Temporary Event Notice does not exempt the holder from any requirements under e.g. planning law</li>
    </ul>

  <p>
    Further information about how to apply for a Temporary Event Notice can be found here:
    <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/temporary-event-notice" target="_blank" rel="noopener noreferrer">
    Apply for a Temporary Event Notice | Sheffield City Council</a>
  </p>
	
    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Apply%20for%20a%20Temporary%20Event%20Notice\`
        "
      >
            Send link to review further information
    </button>
 
  <details class="accordion">
    <summary class="accordion-header">
      <h3>How to Apply</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Customers can apply online or can download an application form and submit this by email to 
        <a href="mailto:licensingservice@sheffield.gov.uk">licensingservice@sheffield.gov.uk</a>
      </p>
      <p>
        Customers must submit:
      <ul>
        <li>a completed Temporary Event Notice application</li>
        <li>the applicable fee for the notice</li>
        <li>a floor plan - where the event is in an open space, or applies to a smaller section of a large event</li>
      </ul>
      <p>
        Current fees can be found on the Sheffield City Council website.
      </p>
      Further information about how to apply and a link to the application form can be found here:
      <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/temporary-event-notice" target="_blank" rel="noopener noreferrer">
      Apply for a Temporary Event Notice | Sheffield City Council</a>
    </p>

    <button
      type="button"
      class="dform_widget email-btn dform_widget_type_button"
      aria-label="For further information send link"
      onclick="
        window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
          KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Apply%20for%20a%20Temporary%20Event%20Notice\`
        "
      >
            Send link to review further information
    </button>

    </div>
  </details>

    <details class="accordion">
    <summary class="accordion-header">
      <h3>What Happens After Application</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        Once the Council receives an application that complies with our restrictions, we will acknowledge the notice and send this back to the applicant.
      </p>
      <p>
        The Council cannot refuse a valid Temporary Event Notice unless the responsible authorities object to it.
        Objections may only be raised if it is considered the event could lead to crime and disorder, cause a public nuisance, be a threat to public 
        safety or put children at risk of harm.
      </p>
      <p>
        During the event or activity a copy of the Temporary Event Notice must be prominently displayed at the premises.
        The Temporary Event Notice must be kept at the premises either in the applicants custody or in the custody of a person they have nominated.
        A police officer or authorised person may request to see this document during the event.
      </p>
      <p>
        Unlike most licences, <strong>tacit consent does apply</strong>. An applicant can carry out the event even if they have not heard back from the Council.
      </p>
    </div>
  </details>
 
  `,
 
  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "temporary_events_notice_information_provided" },
  {
    type: "Information",
    keywords: [
      "temporary",
      "event",
      "notice",
      "temprary",
      "tempory"
    ],
    categories: ["Business", "General Licensing"]
  },
  { date: "11/09/2026", name: "Liz Taster" }
);


const transferAPremisesLicence = new ContentBusiness(
  "transferAPremisesLicence",
  "Transfer a Premises Licence",
  "Information about transferring a premises licence following a sale or change of ownership, including fees, application requirements and timescales.",
  `
  <p>
    If a business with a premises licence is sold or changes ownership, the new owner can apply to transfer the licence into their name.
  </p>
  <p>
    A transfer only changes the licence holder. It does not change the licensed activities, hours or conditions. The new licence holder must follow all existing conditions.
  </p>

  <details class="accordion">
    <summary class="accordion-header">
      <h3>Who Can Apply</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        An individual aged 18 or over, business, partnership or organisation taking over premises used for licensable activities can apply.
      </p>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Cost and Application Requirements</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
    <p>
      A transfer fee applies and is generally non-refundable. Please check the council 
      website for current fees and charges.
    </p>
      <p>You will normally need:</p>
      <ul>
        <li>A completed transfer application</li>
        <li>Written consent from the existing licence holder</li>
        <li>The original premises licence and summary</li>
        <li>Right to Work evidence or a Home Office share code, if applying as an individual</li>
        <li>Confirmation that the existing Designated Premises Supervisor has been notified</li>
      </ul>
      <p>
        If consent from the existing licence holder cannot be obtained, you must explain why and provide evidence that you are legally entitled to occupy the premises.
      </p>
      <p>
        If applying online, South Yorkshire Police will receive the application automatically. Postal applicants must send the Police a copy on the same day.
      </p>
      <p>
        <strong>Application requirements and guidance:</strong><br>
        <a href="https://www.sheffield.gov.uk/business/licences-permits-registrations/premises-licence-transfer" target="_blank" rel="noopener noreferrer">
          Transfer a Premises Licence | Sheffield City Council
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Transfer%20a%20premises%20licence\`
        "
      >
        Send link to review further information
      </button>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>What Happens Next</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        South Yorkshire Police has <strong>14 days</strong> to consider the transfer and may object if it could undermine crime prevention.
      </p>
      <ul>
        <li>The transfer can take immediate interim effect if requested on the application</li>
        <li>If there is no objection, the transfer will be granted</li>
        <li>If an objection is received, a Licensing Committee hearing will normally be held within 20 working days after the consultation ends</li>
        <li>Tacit consent applies if no decision is received by the end of the 14-day period</li>
      </ul>
    </div>
  </details>
  <details class="accordion">
    <summary class="accordion-header">
      <h3>Apply or Give Consent Online</h3>
      <div class="accordion-icon"></div>
    </summary>
    <div class="accordion-content">
      <p>
        <strong>Apply to transfer a premises licence:</strong><br>
        <a href="https://www.gov.uk/apply-for-a-licence/premises-licence/sheffield/change-3" target="_blank" rel="noopener noreferrer">
          Apply to Transfer a Premises Licence | GOV.UK
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Apply%20transfer%20a%20premises%20licence\`
        "
      >
        Send link to review further information
      </button>

      <p>
        <strong>Give consent to transfer a premises licence:</strong><br>
        <a href="https://www.gov.uk/apply-for-a-licence/premises-licence/sheffield/change-6" target="_blank" rel="noopener noreferrer">
          Give Consent to Transfer a Premises Licence | GOV.UK
        </a>
      </p>
      <button
        type="button"
        class="dform_widget email-btn dform_widget_type_button"
        aria-label="For further information send link"
        onclick="
          window.location.href = \`\${window.location.protocol}//\${window.location.hostname}/form/launch/send_link_to_service?\${
            KDF.getParams().customerid ? \`customerid=\${KDF.getParams().customerid}&\` : ''
          }interactionid=\${KDF.getParams().interactionid}&sel_service=Give%20consent%20transfer%20premises%20licence\`
        "
      >
        Send link to review further information
      </button>
    </div>
  </details>

  <h3>Key Information for Call Centre Staff</h3>
  <ul>
    <li>A transfer only changes the <strong>premises licence holder</strong>; the existing activities, hours and conditions remain unchanged.</li>
    <li>Written consent from the existing licence holder is normally required.</li>
    <li>South Yorkshire Police has <strong>14 days</strong> to consider the transfer.</li>
  </ul>
  `,
  { buttonLabel: "", formName: "" },
  { typeKey: "" },
  { typeKey: "premises_licence_information_provided" },
  {
    type: "Application",
    keywords: [
      "transfer a premises licence",
      "premises licence transfer",
      "change licence holder",
      "new business owner",
      "licensed premises",
      "transfer application",
      "licence holder consent",
      "Designated Premises Supervisor",
      "South Yorkshire Police",
      "interim effect",
      "licensing committee",
      "premises lisence transfer"
    ],
    categories: ["Licences, Permits and Registrations", "Alcohol Licensing"]
  },
  { date: "09/09/2026", name: "Andy Walker" }
);


  const generalLicensing = new MenuBusiness(
  "generalLicensing",
  "General Licensing",
  "Information regarding a variety of different types of licensing and registration (not Taxi).",
  [
    animalWelfareLicences,
    applyForAClubPremisesCertificate,
    changeAClubPremisesCertificate,
    changeAPremisesLicence,
    changeClubDetailsOrRules,
    changeDesignatedPremisesSupervisor,
    chaperoneLicences,
    gamblingLicencesPremises,
    gamingMachinePermits,
    houseToHouseCollections,
    hypnotismAuthorisation,
    interimAuthorityNotice,
    marriagePremisesApproval,
    minorVariationPremisesLicence,
    notificationOfAnInterest,
    PavementCafeLicencesHighways,
    personalLicences,
    premisesLicence,
    provisionalStatement,
    removeDPSFromCommunityPremises,
    scrapMetalLicences,
    secondHandDealerReg,
    sexShopSexCinemaLicence,
    sexualEntertainmentVenueLicence,
    skinPiercingRegistration,
    smallSocietyLotteries,
    streetCollectionPermit,
    streetPartyLicences,
    streetTradingConsent,
    temporaryEventNotice,
    transferAPremisesLicence,
  ]
);

//#endregion General Licensing


  // --- ^ - ADD SCRIPT ABOVE THIS LINE - ^ ----------------------------------- \\
  // --------- KEEP THIS AT THE BOTTOM ---------------------------------------- \\

  const business = new ServiceBusiness(
    "business",
    "Business",
    "Information regarding different buisnesses such as taxi licensing",
      [
        taxiLicensing,
        generalLicensing,
      ]
  );


  