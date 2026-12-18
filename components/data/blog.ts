export type BlogPost = {
  id: number;
  slug: string;
  /** ISO 8601 dates. Bump updatedAt whenever the post content changes. */
  publishedAt: string;
  updatedAt?: string;
  /** Service page linked from the end-of-post call to action. */
  relatedService: { label: string; href: string };
  img: string;
  imgAlt?: string;
  title: string;
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string[];
  content: string;
};

const blog: BlogPost[] = [
  {
    id: 1,
    slug: "ambulette-service-brooklyn-ny-guide",
    publishedAt: "2026-11-28",
    updatedAt: "2026-12-18",
    relatedService: { label: "Ambulette Services", href: "/services/ambulette-services/" },
    img: "/blog/blog1.webp",
    title:
      "Ambulette Service in Brooklyn, NY: A Complete Guide for Patients and Families",
    metaTitle: "Ambulette Service Brooklyn NY: Complete 2026 Guide | Health Express",
    metaDescription:
      "Need an ambulette service in Brooklyn, NY? Learn who it is for, how Medicaid rides work, what to expect and how to book a safe wheelchair ride.",
    keywords: [
      "ambulette service brooklyn ny",
      "ambulette Brooklyn",
      "wheelchair transportation Brooklyn",
      "Medicaid ambulette Brooklyn",
      "non-emergency medical transportation Brooklyn",
      "two man assist ambulette",
    ],
    content: `
      Getting to a doctor's appointment should not be the hardest part of the day. Yet for many Brooklyn families, it is.

      A parent who uses a wheelchair, a walk-up apartment with no elevator, or a dialysis schedule three times a week can turn every medical visit into a stressful project.

      That is exactly what an ambulette service in Brooklyn, NY is designed for. This guide explains what an ambulette is, who it is for, how Medicaid rides work in New York, what to expect on the day, and how to book a safe ride with Health Express Ambulette.

      ### What Is an Ambulette? ###

      An ambulette is a wheelchair-accessible vehicle for non-emergency medical transportation. It sits between a taxi and an ambulance: more support than a regular car, but no emergency medical treatment on board.
    A typical ambulette van has a wheelchair lift or ramp, a high roof for easy entry, and floor restraints that lock the wheelchair in place during the ride. Drivers are trained to help passengers from their door to the vehicle and into the clinic or hospital.

    *Important*: an ambulette is not for emergencies. If someone has chest pain, trouble breathing or any life-threatening symptoms, call 911.

    ### Who Needs an Ambulette Service in Brooklyn? ###

    - **Seniors and wheelchair users** who cannot safely use a taxi, bus or subway

    - **Dialysis patients** with regular, recurring appointments

    - **Patients being discharged from hospital** who need a safe ride home

    - **People recovering from surgery** or living with limited mobility

    - **Residents of walk-up buildings** who need help getting down the stairs

    - **Anyone travelling to tests** such as blood work, MRI or CT scans who cannot travel alone

    Going to dialysis or another treatment several times a week? See how [standing orders for recurring ambulette rides](/blog/ambulette-service-brooklyn-ny-dialysis-standing-orders/) work.

    ### Ambulette vs Ambulance vs Taxi ###

    Choosing the right ride protects both the patient and your budget. A taxi or rideshare works for people who can walk and sit unassisted. An ambulance is for emergencies or for patients who must travel lying down. An ambulette fills the gap for everyone in between, especially wheelchair users who need a safe, scheduled ride.

    |  | Ambulette | Ambulance | Taxi / Rideshare |
    | --- | --- | --- | --- |
    | Best for | Wheelchair users, non-emergency trips | Emergencies, patients who must lie down | People who can walk and sit unassisted |
    | Vehicle | Wheelchair lift and securement | Stretcher and medical equipment | Regular car |
    | Staff help | Door-to-door, stairs on request | EMTs or paramedics | Curb to curb |
    | Booking | Scheduled in advance | Call 911 in an emergency | On demand |
    | Medicaid | With prior approval (via MAS) | Covered in emergencies | Rarely covered |

    ### Ambulette Services We Provide in Brooklyn ###

    Health Express Ambulette has been providing medical transportation in New York City since 2009. Our services include:
    - **Ambulette services** – wheelchair-friendly rides to doctor visits, clinics and hospital transfers
    - **Wheelchair and handicapped transportation** – lift-equipped vans with secure wheelchair locks and air conditioning, door to door
    - **Two men assist over stairs** – two trained staff help patients up or down the stairs in buildings without an elevator
    - **Medicaid ambulette service** – rides for eligible elderly and disabled patients with Medicaid approval
    - **Hospital discharge and appointment rides** – including trips to lab tests, MRI and CT scans
    - **Private medical transportation** – comfortable non-emergency rides for patients who prefer to pay privately
    
    Our fleet of 10+ vehicles includes wheelchair lifts, high-top roofs, front and rear air conditioning and heating, and secure wheelchair locking systems.

    ### Does Medicaid Cover Ambulette Rides in Brooklyn? ###

    Yes, for eligible members. New York Medicaid covers non-emergency transportation to and from Medicaid-covered medical appointments, but the trip must be approved in advance.

    Here is how the process works:

    1. **Your doctor orders the ride.** For an ambulette, your physician, nurse practitioner or physician assistant must confirm that you need this level of transport.
    2. **The trip is approved through Medical Answering Services (MAS).** MAS manages Medicaid transportation in New York State on behalf of the Department of Health.
    3. **The ride is assigned to a provider.** Once approved, a Medicaid-enrolled ambulette company such as Health Express can complete the trip.

    Not sure whether you qualify? Call us and we will explain the steps. Medicaid transportation covers medical trips only, not trips to pharmacies, shops or other non-medical places.

    ### What to Expect on Your Ride ###

    ![A driver assists a wheelchair user inside an accessible ambulette van](/blog/blog1.0.webp)

    - **A call before pickup** – our driver calls about 15 minutes before arriving
    - **Door-to-door help** – from your apartment to the van, and into the clinic
    - **Safe securement** – the wheelchair is locked in place and the passenger is belted
    - **A comfortable ride** – climate-controlled vans with smooth suspension
    - **Return trip planning** – we can schedule your ride home in advance

    ### How to Book an Ambulette in Brooklyn ###

    1. **Call or book online.** Phone [917-514-3080](tel:+19175143080) or use our [online booking form](/schedule/).
    2. **Share pickup, time and needs.** Provide the pickup address, appointment time, destination, wheelchair or stair needs, and whether Medicaid applies.
    3. **Driver calls before pickup.** Your driver calls ahead so you are ready on time.
    4. **Door-to-door ride and return.** We take you to your appointment and bring you home.

    **Health Express Ambulette · 917-514-3080 · Medicaid accepted for approved trips**

    **Tip:** Book as early as you can for regular appointments such as dialysis or physical therapy. For same-day requests, please call us directly.

    ### Areas We Serve ###

    We serve patients across Brooklyn, including South Brooklyn, as well as Staten Island and other parts of New York City. Common trips include rides to Brooklyn hospitals, dialysis centres, rehab facilities, specialist offices and imaging centres. Call us to confirm pickup for your neighbourhood.

    ### How to Choose a Reliable Ambulette Company ###

    - **Experience** – how long has the company served Brooklyn?
    - **Vehicles** – are the vans lift-equipped, clean and climate-controlled?
    - **Staff help** – will they help with stairs and walk the patient inside?
    - **Medicaid** – do they accept Medicaid for approved trips?
    - **Communication** – do they call before pickup and handle return rides?

    ### Frequently Asked Questions ###

    **What is the difference between an ambulette and an ambulance?**

    An ambulette is a wheelchair-accessible vehicle for non-emergency trips. An ambulance carries emergency medical staff and equipment and is used for emergencies or for patients who must lie down.

    **Does Medicaid pay for ambulette service in Brooklyn?**

    Medicaid can cover ambulette rides to medical appointments for eligible members when the trip is ordered by a medical practitioner and approved in advance through Medical Answering Services (MAS).

    **Can you help a patient who lives on the 2nd or 3rd floor?**

    Yes. Our two men assist service helps patients up and down the stairs in buildings without an elevator.

    **How far in advance should I book?**

    Booking a day or more ahead is best, especially for recurring trips. For same-day requests, call us directly and we will check availability.

    **Can a family member ride along?**

    In many cases, yes. Let us know when you book so we can plan seating.

    ### Book a Safe Ambulette Ride in Brooklyn ###

    Health Express Ambulette has helped New York families get to their medical appointments safely since 2009. Call us today to schedule a ride or ask about Medicaid transportation.

    - **Phone / WhatsApp:** [917-514-3080](tel:+19175143080) · [Message us on WhatsApp](https://wa.me/19175143080)
    - **Email:** [info@healthexpressambulette.com](mailto:info@healthexpressambulette.com)
    - **Address:** 155 Water Street, Brooklyn, NY 11201

    Ready to book? [Schedule a ride](/schedule/) or call [917-514-3080](tel:+19175143080).

    `,
  },
  {
    id: 2,
    slug: "transportation-for-seniors-to-medical-appointments",
    publishedAt: "2026-11-28",
    updatedAt: "2026-12-05",
    relatedService: { label: "Private Medical Transportation", href: "/services/private-medical-transportation/" },
    img: "/blog/blog2.webp",
    imgAlt:
      "Senior couple arriving at a medical clinic with help from a transportation driver in NYC",
    title:
      "Transportation for Seniors to Medical Appointments: A Practical Guide for NYC Families (2026)",
    metaTitle:
      "Transportation for Seniors to Medical Appointments | NYC Guide",
    metaDescription:
      "Compare transportation options for seniors to medical appointments in NYC: ambulette, paratransit, rideshare, Medicaid and Medicare coverage, and booking tips.",
    keywords: [
      "transportation for seniors to medical appointments",
      "senior medical transportation NYC",
      "rides for seniors to doctor appointments",
      "does Medicare cover transportation to doctor",
      "Medicaid transportation New York",
      "elderly transportation Brooklyn",
    ],
    content: `
      Missed medical appointments are rarely about forgetting. For many older New Yorkers, the real problem is getting there. Stairs without an elevator, a long walk to the subway, a wheelchair that will not fit in a taxi, or a son or daughter who cannot leave work every week – all of these turn a routine check-up into a challenge.

      This guide compares the main transportation options for seniors to medical appointments in New York City, explains what Medicaid and Medicare may cover, and shares practical tips for families who arrange rides for a parent or grandparent.

      ### Why Reliable Transportation Matters for Seniors ###

      - **Missed appointments delay care** – follow-ups, tests and treatments get pushed back.
      - **Recurring treatments need consistency** – dialysis, physical therapy and chemotherapy depend on regular attendance.
      - **Safety comes first** – falls during transfers or on stairs are a real risk for frail seniors.
      - **Caregivers get relief** – a dependable ride service means family members do not have to take time off for every visit.

      ### Transportation Options for Seniors in NYC ###

      Compare the main options for a medical trip. Learn more about our [ambulette service in Brooklyn](/ambulette-service-brooklyn/) and read our [ambulette service guide](/blog/ambulette-service-brooklyn-ny-guide/).

      |  | Ambulette | Paratransit | Rideshare / Taxi |
      | --- | --- | --- | --- |
      | Door-to-door | Yes, including help inside and on stairs | Usually curb to curb | Curb to curb |
      | Wheelchair | Lift-equipped, wheelchair secured | Accessible vehicles | Limited; request a wheelchair-accessible vehicle |
      | Booking | Scheduled; same-day may be possible | Book in advance; eligibility needed | On demand |
      | Who pays | Medicaid (approved) or private pay | Public fare | Private pay |
      | Best for | Mobility needs, dialysis and discharge | Independent travellers | Seniors who walk unassisted |

      **Match the ride to the rider's mobility, not just the price.**

      Family and friends can be a personal option for occasional appointments, while public transit may work for seniors who travel independently. Both can be difficult to rely on for recurring visits or mobility needs.

      ### Does Medicaid Cover Transportation to Medical Appointments in New York? ###

      Yes – for eligible members, and with prior approval. New York Medicaid covers non-emergency transportation to and from Medicaid-covered medical services. The NYS Department of Health contracts with Medical Answering Services (MAS) to schedule and approve these trips.

      - The ride must be to a medical appointment, not to shops, pharmacies or social activities.
      - For an ambulette, a doctor, nurse practitioner or physician assistant must confirm the need for that level of transport.
      - Once MAS approves the trip, an enrolled provider – such as Health Express Ambulette – can complete it.

      Learn more from the [New York State Department of Health](https://www.health.ny.gov/health_care/medicaid/members/medtrans_overview.htm) or [Medical Answering Services](https://www.medanswering.com/). You can also read about our [Medicaid ambulette service](/services/medicaid-ambulette-service/).

      ### Does Medicare Cover Rides to Doctor Appointments? ###

      Usually not for routine visits. Original Medicare covers emergency ambulance transport and only limited non-emergency ambulance trips when medically necessary. It generally does not pay for rides to regular check-ups.

      Some Medicare Advantage plans include a transportation benefit, and seniors who qualify for both Medicare and Medicaid may be able to use Medicaid transportation. Check your plan documents or call your plan to confirm what is covered.

      If no coverage applies, [private medical transportation](/services/private-medical-transportation/) is still an option for families who want a safe, scheduled, door-to-door ride.

      ### How Families Can Plan Rides ###

      ![Daughter booking medical transportation for her elderly father](/blog/blog2.0.webp)

      - Keep one calendar for all appointments and share it with siblings or caregivers.
      - Book recurring rides for dialysis or therapy so they are locked in each week.
      - Describe mobility needs clearly – wheelchair, walker, oxygen or stairs.
      - Ask about return trips and how long the driver can wait.
      - Save the provider's number in your parent's phone and on the fridge.

      ### Appointment-Day Checklist ###

      For families and caregivers in NYC:

      - Confirm the appointment time and address the day before.
      - Book the ride at least one to two days ahead when possible.
      - Mention wheelchair, walker or stair needs.
      - Prepare photo ID, insurance and Medicaid cards.
      - Pack a medication list and the doctor's notes.
      - Plan the return trip before leaving home.

      ### Choosing the Right Senior Transportation Provider ###

      | Question to ask | Why it matters |
      | --- | --- |
      | Do you provide door-to-door help? | Many seniors need help from the apartment, not just from the curb. |
      | Are your vans wheelchair accessible? | Lifts, high roofs and wheelchair locks keep riders safe. |
      | Can you help with stairs? | Essential for walk-up buildings without an elevator. |
      | Do you accept Medicaid? | Approved Medicaid trips can remove the cost for eligible members. |
      | How do you handle return rides? | Avoids long waits after the appointment. |

      Ask about [wheelchair transportation](/services/wheelchair-handicapped-transportation/), [two men assist](/services/two-men-assist-over-stairs/), and [private medical transportation](/services/private-medical-transportation/) when comparing providers.

      ### How Health Express Ambulette Helps NYC Seniors ###

      Since 2009, Health Express Ambulette has provided non-emergency medical transportation for seniors and people with disabilities in New York City. We offer wheelchair-accessible vans, [two men assist over stairs](/services/two-men-assist-over-stairs/) for walk-up buildings, [Medicaid rides](/services/medicaid-ambulette-service/) for approved trips and [private medical transportation](/services/private-medical-transportation/). Drivers call ahead before pickup, and we help riders from door to door.

      ### Frequently Asked Questions ###

      **What is the best transportation for seniors to medical appointments?**

      It depends on mobility. Seniors who walk unassisted can use a taxi or rideshare. Wheelchair users and those who need help on stairs are usually safest in an ambulette with trained staff.

      **Does Medicaid pay for rides to doctor appointments in New York?**

      Yes, for eligible members when the trip is to a Medicaid-covered medical service and is approved in advance through Medical Answering Services (MAS).

      **Does Medicare cover transportation to doctor appointments?**

      Original Medicare generally does not cover rides to routine appointments. Some Medicare Advantage plans include a transportation benefit, so check your plan.

      **Can someone go with my parent to the appointment?**

      Often, yes. Tell the provider when booking so they can plan space for a companion.

      **How far ahead should I book?**

      One to two days ahead is ideal, and recurring rides can be scheduled weekly. Some providers can help with same-day requests by phone.

      ### Book Safe Medical Transportation for Your Loved One ###

      Give your family peace of mind. Health Express Ambulette makes medical appointments easier for seniors across Brooklyn and New York City.

      - **Phone / WhatsApp:** [917-514-3080](tel:+19175143080) · [Message us on WhatsApp](https://wa.me/19175143080)
      - **Email:** [info@healthexpressambulette.com](mailto:info@healthexpressambulette.com)
      - **Address:** 155 Water Street, Brooklyn, NY 11201

      Ready to book? [Book a ride](/schedule/) or call [917-514-3080](tel:+19175143080).
    `,
  },
  {
    id: 3,
    slug: "non-emergency-medical-transportation-nyc",
    publishedAt: "2026-12-10",
    relatedService: { label: "Medicaid Ambulette Service", href: "/services/medicaid-ambulette-service/" },
    img: "/blog/blog3.webp",
    imgAlt:
      "Smiling senior woman on a stretcher holding hands with a Health Express crew member inside a medical transport van",
    title:
      "Non-Emergency Medical Transportation in NYC: A 2026 Guide for Patients and Families",
    metaTitle: "Non-Emergency Medical Transportation NYC: 2026 Guide",
    metaDescription:
      "How non-emergency medical transportation works in NYC: who qualifies, ambulette vs stretcher rides, Medicaid coverage through MAS, and how to book.",
    keywords: [
      "non-emergency medical transportation NYC",
      "NEMT New York City",
      "Medicaid transportation NYC",
      "medical answering services MAS",
      "ambulette NYC",
      "stretcher transportation NYC",
      "wheelchair transportation NYC",
    ],
    content: `
      Getting to a dialysis session, a chemo appointment or a hospital discharge should not depend on whether a family member can take the day off. Non-emergency medical transportation in NYC gives patients who cannot safely use a taxi, subway or bus a trained driver, an accessible vehicle and door-to-door help.

      Health Express Ambulette has driven New Yorkers to medical appointments since 2009, from our base at 155 Water Street in Brooklyn. This guide explains how non-emergency medical transportation (NEMT) works in New York City, who qualifies, what Medicaid covers, and how to book a ride without stress.

      **Quick answer:** Non-emergency medical transportation (NEMT) in NYC is pre-scheduled, door-to-door transport to medical care for people who are not in a medical emergency but cannot travel safely on their own. Options include ambulette (wheelchair van), stretcher and livery service. NYS Medicaid covers prior-authorized trips at no cost to the member, booked through Medical Answering Services (MAS) at [844-666-6270](tel:+18446666270). Private-pay rides can be booked directly with a provider such as Health Express Ambulette, 24/7, at [917-514-3080](tel:+19175143080).

      ### What Is Non-Emergency Medical Transportation? ###

      NEMT is transportation to and from medical care when the trip is planned, not urgent. The patient is stable, but a health condition, a disability or age makes ordinary travel unsafe or impossible.

      *It is not an ambulance.* If someone has chest pain, trouble breathing, signs of a stroke or a serious injury, call 911. NEMT is for the appointments you can see coming: weekly dialysis, a cardiology follow-up, physical therapy or the ride home after a hospital stay.

      ### Who Needs Non-Emergency Medical Transportation in NYC? ###

      ![Two Health Express crew members carry a senior down a Brooklyn brownstone stoop in a stair chair](/images/home/stairs-assist.webp)

      In our experience, most riders fall into one of these groups:

      - **Seniors** who can no longer drive or manage subway stairs and transfers
      - **Wheelchair users** who need a lift or ramp and proper wheelchair securement
      - **Patients after surgery or a hospital stay** who are weak, sore or on new medication
      - **People with chronic conditions** who travel often, such as dialysis and chemotherapy patients
      - **Bed-bound or low-mobility patients** who must travel lying down on a stretcher
      - **Residents of walk-up buildings** who need help getting down the stairs before the ride even starts

      New York adds its own challenges: brownstone stoops, fifth-floor walk-ups, double-parked streets and hospital entrances with no curb space. Walk-up building? Our [two-person crew handles the stairs](/services/two-men-assist-over-stairs/).

      ### Types of Non-Emergency Medical Transportation ###

      | Service | Best for | What to expect |
      | --- | --- | --- |
      | [Ambulette (wheelchair van)](/services/ambulette-services/) | Wheelchair users and riders who cannot climb into a car | Hydraulic lift or ramp, wheelchair locked in place, driver assists door to door |
      | [Wheelchair transportation](/services/wheelchair-handicapped-transportation/) | Riders who use their own wheelchair daily | Same accessible van; you stay in your chair for the whole trip |
      | [Stretcher transportation](/services/stretcher-services/) | Bed-bound patients who must lie flat but need no medical monitoring | Stretcher-equipped vehicle and a two-person crew |
      | [Two-person stair assist](/services/two-men-assist-over-stairs/) | Walk-ups and homes without an elevator | Two crew members carry the rider safely in a stair chair |
      | Livery | Riders who can walk with little help | A standard vehicle with a driver who knows medical pickups |
      | [Private medical transportation](/services/private-medical-transportation/) | Patients paying privately or wanting extra comfort | Booked directly, with flexible scheduling |

      **Tip:** If you are unsure which level is right, tell the dispatcher how the patient moves today, not how they moved last year. Honest details keep everyone safe.

      ### Does Medicaid Cover Non-Emergency Medical Transportation in NYC? ###

      Yes. New York State Medicaid covers transportation to and from Medicaid-covered medical services when the trip is prior-authorized. Covered trips cost the member nothing.

      Here is how it works in New York City:

      1. **The broker is MAS.** The New York State Department of Health contracts with Medical Answering Services (MAS) to schedule Medicaid trips. Members in NYC call [844-666-6270](tel:+18446666270) or book online at [medanswering.com](https://www.medanswering.com/).
      2. **Book early.** For routine appointments, MAS asks for 72 hours' notice. Urgent trips, such as hospital discharges, sick visits and dialysis, can often be arranged the same day.
      3. **Your doctor confirms the level of service.** When a member needs a taxi, ambulette or non-emergency ambulance, MAS works with the healthcare provider to document that need.
      4. **Recurring care uses standing orders.** For regular treatment like dialysis, the medical facility sets up a standing order so you do not book every trip yourself.
      5. **MAS assigns an enrolled provider.** Health Express Ambulette is a New York State Medicaid provider and works with MAS, so Medicaid members can ride with us.

      Have these details ready when you call MAS: full name, date of birth, Medicaid ID number, pickup address with ZIP code, phone number, the provider's name and address, and the appointment date and time. Learn more on our [Medicaid ambulette service](/services/medicaid-ambulette-service/) page or from the [New York State Department of Health](https://www.health.ny.gov/health_care/medicaid/members/medtrans_overview.htm).

      Not on Medicaid? You can book [private medical transportation](/services/private-medical-transportation/) directly with us. Call for a quote before your trip.

      ### How to Book Non-Emergency Medical Transportation with Health Express ###

      ![A Health Express driver helps a smiling senior in a wheelchair onto the van's hydraulic lift](/images/home/wheelchair-lift.webp)

      1. **Call or request a callback.** Our phone line, [917-514-3080](tel:+19175143080), is open 24 hours a day, 7 days a week.
      2. **Schedule your pickup.** Choose a date and time [online](/schedule/) or by phone. Same-day requests are handled by phone.
      3. **Get a heads-up call.** Your driver calls about 15 minutes before pickup, so nobody waits outside in the cold.
      4. **Door-to-door help.** The driver helps the rider from the door, into the vehicle and into the clinic, then back home after the visit.

      We also arrange recurring rides for dialysis, chemotherapy, nursing homes, and adult and children's day care programs.

      ### What Makes a Safe NEMT Provider? A Checklist for Families ###

      ![Inside a wheelchair-accessible van: a wheelchair locked to the floor with four-point straps](/images/home/van-interior.webp)

      Before you trust anyone with a parent or patient, check these points:

      - **Licensing:** the company holds USDOT and NYSDOT licenses
      - **Medicaid enrollment:** it is a New York State Medicaid provider, if you plan to use Medicaid
      - **Trained drivers:** drivers are CPR-trained and know how to transfer a patient safely
      - **Privacy:** the company follows HIPAA rules with medical information
      - **Right equipment:** high-top vans, wheelchair lifts, hydraulic rear lifts and secure wheelchair locks
      - **Comfort:** heating and A/C in the front and back, and a smooth suspension for sore or fragile riders
      - **Availability:** someone answers the phone at 6 a.m. and 11 p.m.
      - **Track record:** years of service and partners you recognize

      Health Express ticks every box: licensed since 2009, CPR-trained drivers, a 24/7 phone line, and partners including MAS, Ride Health, Sentry and MTM.

      ### Tips from Our Drivers for a Smoother Ride ###

      After years of NYC pickups, our crews see the same small problems again and again. A little preparation solves most of them:

      - **Mention stairs and elevators when you book.** A walk-up needs a two-person crew, and telling us in advance avoids delays.
      - **Keep medications, ID and insurance cards in one bag.** Add the clinic's address and phone number.
      - **Plan the return trip.** Ask the clinic roughly how long the visit will take and share it with dispatch.
      - **Bring a light blanket in winter.** Hospital lobbies and curbs get cold while you wait for paperwork.
      - **Tell us about oxygen, walkers or mobility aids.** We will make sure there is room and the right setup.
      - **Keep your phone on and charged.** The driver's 15-minute call only helps if someone answers.

      ### Common Places We Take Riders ###

      ![Health Express Ambulette van with a stretcher set up inside for a two-person crew](/images/stretcher.webp)

      - Dialysis centers for regular treatment
      - Chemotherapy and infusion centers
      - Hospital discharges and transfers between facilities
      - Doctor's visits and specialist follow-ups
      - Lab tests and imaging appointments
      - Nursing homes and rehab centers
      - Adult and children's day care programs

      Stretcher rides come with a two-person crew, door to door, and our CPR-trained crew members stay with riders for the whole trip.

      ### Frequently Asked Questions ###

      **How far in advance should I book non-emergency medical transportation in NYC?**

      For Medicaid trips, MAS asks for 72 hours' notice for routine appointments. For private rides with Health Express, book as early as you can. Our 24/7 phone line also handles same-day requests when a vehicle is available.

      **Is an ambulette the same as an ambulance?**

      No. An ambulette is a wheelchair-accessible van for stable patients. An ambulance carries patients who need medical care on the way. In an emergency, call 911.

      **Can a family member ride along?**

      In most cases, yes. Let us know when you book so we can plan seating.

      **Can I stay in my own wheelchair?**

      Yes. Our vans have lifts or ramps and secure locks, so you ride in your own chair.

      **Do you help patients who live in walk-up buildings?**

      Yes. Our two-person stair assist team carries riders up and down stairs in a stair chair.

      **What if my appointment runs late?**

      Call dispatch when the visit ends. Our team is available around the clock.

      ### Book Non-Emergency Medical Transportation in NYC Today ###

      Whether it is a weekly dialysis run or a single ride home from the hospital, you deserve a driver who shows up on time and treats your family with care. Health Express Ambulette has provided non-emergency medical transportation in NYC since 2009, with licensed vehicles, CPR-trained drivers and a phone line that never closes.

      - **Phone / WhatsApp:** [917-514-3080](tel:+19175143080) · [Message us on WhatsApp](https://wa.me/19175143080)
      - **Email:** [info@healthexpressambulette.com](mailto:info@healthexpressambulette.com)
      - **Address:** 155 Water Street, Brooklyn, NY 11201

      Ready to book? [Schedule your ride online](/schedule/) or call [917-514-3080](tel:+19175143080).

      *This article is for general information and does not replace medical advice. Medicaid rules can change; confirm current details with MAS or the New York State Department of Health.*
    `,
  },
  {
    id: 4,
    slug: "ambulette-service-brooklyn-ny-dialysis-standing-orders",
    publishedAt: "2026-12-18",
    relatedService: { label: "Ambulette Services", href: "/services/ambulette-services/" },
    img: "/blog/blog4.webp",
    imgAlt: "Ambulette service in Brooklyn NY for dialysis and recurring treatments",
    title:
      "Ambulette Service in Brooklyn, NY for Dialysis and Recurring Treatments: How Standing Orders Work",
    metaTitle: "Ambulette Service Brooklyn NY for Dialysis Rides | Health Express",
    metaDescription:
      "Need an ambulette service in Brooklyn, NY for dialysis or ongoing treatment? See how standing orders, Medicaid rides and stair assist work. Open 24/7.",
    keywords: [
      "ambulette service brooklyn ny",
      "ambulette for dialysis Brooklyn",
      "recurring medical transportation Brooklyn",
      "standing order ambulette",
      "Medicaid ambulette Brooklyn",
      "wheelchair transportation to dialysis NYC",
    ],
    content: `
      If you or someone you love goes to dialysis three times a week, you already know the hardest part isn't always the treatment. It's getting there. Every single time. On cold mornings, after a long night, from a third-floor walk-up, and back home again when you're tired and drained.

      A dependable ambulette service in Brooklyn, NY takes that worry off your plate. And for anyone with a regular treatment schedule, the smartest way to use one is a standing order: one setup, and your rides simply repeat on the days you need them. This guide explains how standing orders work, who they help, how Medicaid fits in, and what a typical treatment day looks like with Health Express Ambulette.

      ### Why Recurring Treatments Need a Reliable Ambulette Service in Brooklyn ###

      ![Patient receiving dialysis treatment in New York](/blog/blog4-dialysis.webp)

      Missing a one-time checkup is an inconvenience. Missing dialysis, chemotherapy or radiation can set treatment back and affect your health. That's why patients with ongoing care need transportation that is consistent, not just available.

      Buses, subways and rideshares often don't work for these patients. Many use a wheelchair, feel weak after treatment, or live in buildings with stairs and no elevator. An [ambulette](/services/ambulette-services/) is built for exactly this: a wheelchair-accessible van with a lift, secure wheelchair locks and a trained driver who helps you from your door to the treatment chair and back.

      ### What Is a Standing Order for Ambulette Rides? ###

      A standing order is a recurring ride schedule that is set up once and then repeats automatically. Instead of calling to book every trip, your pickup days, times and addresses are saved, and your rides happen on the same schedule every week.

      ![How a standing order for ambulette service in Brooklyn NY works](/blog/blog4-standing-order-graphic.webp)

      With a standing order you get:

      - **No re-booking:** your rides repeat on your treatment days without a new call each time
      - **Consistent pickup times** that match your appointment slot
      - **A return trip home** planned around your treatment, not left to chance
      - **Less stress for caregivers,** who no longer have to arrange every ride

      If your schedule changes, for example a new chair time or a hospital stay, one call updates the order.

      ### Who Benefits Most from Recurring Ambulette Rides? ###

      Standing orders are a good fit for anyone with a set, repeating schedule of care, including patients going to:

      - **Dialysis,** usually three days a week
      - **Chemotherapy or radiation** cycles at cancer centers
      - **Physical, occupational or wound care therapy** over several weeks
      - **Adult day care programs** and regular specialist follow-ups

      Our team also serves patients after hospital discharge, people who need [stretcher services](/services/stretcher-services/), and families who need [wheelchair transportation](/services/wheelchair-handicapped-transportation/) for regular visits.

      ### How to Set Up Recurring Ambulette Service in Brooklyn, NY ###

      Setting up a standing order is simple. Here's how it works with Health Express Ambulette:

      1. **Call us or book online.** Reach our team at [1-917-514-3080](tel:+19175143080) or use the [online booking form](/schedule/). We're open 24/7.
      2. **Share your schedule.** Tell us your treatment days, appointment times, pickup address and the treatment center address.
      3. **Tell us about mobility needs.** Let us know if the patient uses a wheelchair or needs a stretcher, and whether there are stairs at home.
      4. **Confirm payment.** We'll help you understand whether the trips can go through Medicaid, or set up private pay by credit card.
      5. **Ride on schedule.** Your driver calls about 15 minutes before each pickup, so you're never left waiting at the door.

      ![What to have ready when booking an ambulette in Brooklyn](/blog/blog4-booking-checklist-graphic.webp)

      ### Using Medicaid for Recurring Ambulette Rides ###

      For many Brooklyn patients, Medicaid can cover ambulette trips to medical appointments when the ride is medically necessary. In New York, Medicaid transportation is arranged through the state's transportation manager, Medical Answering Services (MAS). Your doctor, dialysis center or other provider usually needs to confirm that you need ambulette-level transport before trips are approved.

      For treatments that repeat on a schedule, approval can often cover a series of trips, so you don't start from scratch for every ride. Health Express Ambulette is a New York State Medicaid provider and works with MAS, so our team can help you through the steps. Learn more on our [Medicaid ambulette service](/services/medicaid-ambulette-service/) page.

      Not on Medicaid? [Private medical transportation](/services/private-medical-transportation/) is available and can be paid by credit card. Coverage rules can change and depend on each patient, so it's always worth confirming eligibility before the first ride.

      ### What a Typical Dialysis Day Looks Like ###

      ![Two-person stair assist for an ambulette patient in a Brooklyn walk-up](/blog/blog4-stair-assist.webp)

      Here's what a regular treatment day looks like once your standing order is in place:

      - **A heads-up call:** your driver calls about 15 minutes before arriving.
      - **Door-to-door help:** the driver meets you at your door, not at the curb.
      - **Help with stairs:** if you live in a walk-up, our [two men assist over stairs](/services/two-men-assist-over-stairs/) service uses trained staff to carry you safely up or down.
      - **A secure ride:** your wheelchair is locked in place in a high-roof van with heating and air conditioning.
      - **Drop-off at the unit:** we bring you to the right entrance of your treatment center.
      - **The ride home:** your return trip is coordinated around your treatment, and we bring you back inside your home.

      Our drivers are CPR-trained and speak English, Spanish and Russian, which helps many families across Brooklyn feel more comfortable from the first ride.

      ### Tips for Patients and Caregivers ###

      ![Inside a wheelchair-accessible Health Express ambulette van](/blog/blog4-van-interior.webp)

      - **Keep a ride folder** with the patient's Medicaid ID, the treatment center's address and our phone number.
      - **Tell us right away about schedule changes,** holidays or hospital stays so the standing order can be paused or updated.
      - **Dress in layers and bring a light blanket.** Many patients feel cold after dialysis.
      - **Have a small bag ready** with water (if allowed), snacks your care team approves, and any paperwork the center needs.
      - **Plan for a companion** if the patient needs support. Let us know when booking if a family member or aide will ride along.

      ### Why Brooklyn Families Choose Health Express Ambulette ###

      ![Health Express Ambulette van serving patients in Brooklyn NY](/blog/blog4-van.webp)

      Since 2009, Health Express Ambulette has helped patients and healthcare facilities across New York City get to their care safely. Families trust us for recurring rides because we offer:

      - **24/7 service,** including weekends and same-day requests by phone
      - **USDOT and NYSDOT licensed vehicles** and HIPAA-compliant service
      - **CPR-trained drivers** who help door to door
      - **Standing orders** for dialysis, chemo and other regular treatments
      - **Medicaid accepted,** plus private pay options

      ### Areas We Serve in Brooklyn and Beyond ###

      We provide [ambulette service across Brooklyn](/ambulette-service-brooklyn/), including all Brooklyn ZIP codes and neighborhoods such as Bay Ridge, Bensonhurst, Borough Park, Flatbush, Sheepshead Bay, Brighton Beach and Coney Island. See our [South Brooklyn ambulette](/south-brooklyn-ambulette/) page for more. We also serve Staten Island, Queens, Manhattan, the Bronx and Nassau County.

      New to ambulettes? Start with our [complete guide to ambulette service in Brooklyn, NY](/blog/ambulette-service-brooklyn-ny-guide/) or our guide to [non-emergency medical transportation in NYC](/blog/non-emergency-medical-transportation-nyc/).

      ### Frequently Asked Questions ###

      **Can I schedule ambulette rides three days a week for dialysis?**

      Yes. A standing order lets you set up rides on the same days and times every week, such as Monday, Wednesday and Friday, so you don't have to book each trip.

      **What if my treatment schedule changes?**

      Just call our team. We can update your pickup times, add or remove days, or pause the standing order during a hospital stay or holiday.

      **Does Medicaid cover recurring ambulette rides in Brooklyn?**

      Medicaid may cover ambulette rides when they are medically necessary and approved through MAS. Your provider usually needs to confirm your transport needs. We're a New York State Medicaid provider and can help you with the process.

      **Can a dialysis center or nursing home book rides for a patient?**

      Yes. We work with healthcare facilities as well as individual patients and families, and can coordinate recurring trips for patients in their care.

      **Do your drivers speak languages other than English?**

      Yes. Our drivers speak English, Spanish and Russian.

      ### Set Up Your Recurring Rides Today ###

      Treatment is hard enough. Getting there shouldn't be. Whether you need rides for dialysis, chemotherapy or ongoing therapy, our team will build a schedule that fits your care and keeps you on time, every time.

      Call Health Express Ambulette at [1-917-514-3080](tel:+19175143080) or [book your ride online](/schedule/). We're available 24/7 at 155 Water Street, Brooklyn, NY 11201.
    `,
  },
];

export const BLOG_AUTHOR = "Health Express Ambulette Team";

export default blog;
