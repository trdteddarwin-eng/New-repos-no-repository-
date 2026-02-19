import { IconType } from "react-icons";
import {
  FiActivity,
  FiTarget,
  FiSmile,
  FiZap,
  FiSun,
  FiHeart,
} from "react-icons/fi";
import { GiBrain } from "react-icons/gi";

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface Service {
  slug: string;
  title: string;
  icon: IconType;
  shortDescription: string;
  heroSubtitle: string;
  detailedDescription: string[];
  whatToExpect: string[];
  benefits: string[];
  imagePath: string;
  faqs: ServiceFAQ[];
}

export const services: Service[] = [
  {
    slug: "spinal-adjustments",
    title: "Spinal Adjustments",
    icon: FiActivity,
    shortDescription:
      "Our core service — precise spinal manipulations that restore proper alignment, reduce nerve interference, and relieve pain throughout the body.",
    heroSubtitle:
      "Restore your body's natural alignment with expert chiropractic adjustments tailored to your needs.",
    detailedDescription: [
      "Spinal adjustments, also known as spinal manipulation, are the foundation of chiropractic care. During an adjustment, your chiropractor applies a controlled, sudden force to a specific joint in the spine. This technique corrects structural alignment issues, improves your body's physical function, and reduces nerve irritability that can cause pain, inflammation, and muscle tension.",
      "Misalignments in the spine — called subluxations — can develop gradually from poor posture, repetitive stress, injuries, or the natural aging process. These misalignments put pressure on surrounding nerves and tissues, leading to discomfort that can radiate throughout the body. Spinal adjustments relieve this pressure, restoring proper communication between your brain and body.",
      "At AlignWell, we use a combination of manual adjustment techniques including Diversified, Thompson Drop-Table, and Activator Methods. Your treatment plan is personalized based on a thorough examination that includes posture analysis, range-of-motion testing, and when necessary, digital imaging to pinpoint the exact areas that need attention.",
    ],
    whatToExpect: [
      "A comprehensive initial consultation reviewing your health history, lifestyle, and specific concerns",
      "Physical examination including posture analysis, spinal palpation, and range-of-motion tests",
      "A clear explanation of any findings and a recommended treatment plan",
      "Gentle, precise adjustments using the technique best suited to your condition",
      "Post-adjustment guidance on stretches, exercises, or ergonomic changes to support your progress",
      "Follow-up visits to monitor improvement and adjust your plan as needed",
    ],
    benefits: [
      "Immediate relief from back pain, stiffness, and muscle tension",
      "Improved range of motion and flexibility throughout the spine",
      "Reduced nerve interference for better overall body function",
      "Enhanced posture and spinal alignment over time",
      "Drug-free approach to managing chronic and acute pain",
    ],
    imagePath: "/services/spinal-adjustments.png",
    faqs: [
      {
        question: "Does a spinal adjustment hurt?",
        answer:
          "Most patients feel little to no pain during an adjustment. You may feel a brief sensation of pressure and sometimes hear a popping sound — this is simply gas being released from the joint. Some patients experience mild soreness for 12–24 hours after their first few sessions, similar to what you might feel after starting a new workout.",
      },
      {
        question: "How many sessions will I need?",
        answer:
          "This depends on the nature and severity of your condition. Some patients experience significant relief after just one visit, while chronic issues may require a series of sessions over several weeks. After your initial evaluation, we'll provide a personalized treatment plan with a clear timeline.",
      },
      {
        question: "Is chiropractic adjustment safe?",
        answer:
          "Yes. Spinal adjustments performed by a licensed chiropractor are widely recognized as one of the safest, drug-free, non-invasive treatments available for musculoskeletal complaints. Serious complications are extremely rare. We conduct a thorough evaluation before any adjustment to ensure it is appropriate for you.",
      },
      {
        question: "What is the popping sound during an adjustment?",
        answer:
          "The popping or cracking sound is called cavitation. It occurs when a quick stretch of the joint capsule releases gas bubbles from the synovial fluid. It's completely harmless and is not an indicator of bones cracking or grinding.",
      },
      {
        question: "Can I get adjusted if I've had back surgery?",
        answer:
          "In many cases, yes. We take a careful approach with post-surgical patients, focusing on areas above and below the surgical site. Your chiropractor will review your surgical history and imaging before recommending any treatment, and may use gentler techniques such as the Activator Method.",
      },
      {
        question: "Do I need a referral from my doctor?",
        answer:
          "No referral is needed to see a chiropractor. However, we're happy to coordinate with your primary care physician or specialist to ensure your care is well-integrated with any other treatments you may be receiving.",
      },
    ],
  },
  {
    slug: "sports-injury-rehab",
    title: "Sports Injury Rehab",
    icon: FiTarget,
    shortDescription:
      "Specialized rehabilitation programs designed for athletes at every level. We help you recover faster and return to peak performance.",
    heroSubtitle:
      "Get back in the game faster with targeted sports rehabilitation and performance optimization.",
    detailedDescription: [
      "Sports injuries — whether from a weekend game or professional competition — require specialized care that addresses both the injury itself and the movement patterns that caused it. Our sports injury rehabilitation program combines chiropractic adjustments with evidence-based rehab protocols to accelerate healing, restore function, and reduce the risk of re-injury.",
      "Common sports injuries we treat include sprains, strains, tendinitis, rotator cuff injuries, runner's knee, shin splints, and sports-related back pain. We go beyond symptom relief by analyzing your biomechanics to identify muscle imbalances, joint restrictions, and movement dysfunctions that may have contributed to your injury.",
      "Our approach integrates spinal and extremity adjustments, soft tissue therapies such as myofascial release and instrument-assisted techniques, targeted exercise rehabilitation, and sport-specific functional training. Whether you're recovering from an acute injury or dealing with a chronic overuse condition, we design a program to get you back to full activity safely.",
    ],
    whatToExpect: [
      "Detailed evaluation of your injury including mechanism, severity, and impact on your sport",
      "Biomechanical assessment to identify contributing factors like muscle imbalances or restricted joints",
      "A phased recovery plan: pain reduction, mobility restoration, strength rebuilding, return-to-sport",
      "Hands-on treatment including adjustments, soft tissue work, and therapeutic exercises",
      "Sport-specific drills and functional training as you near full recovery",
      "Injury prevention strategies and maintenance recommendations for long-term performance",
    ],
    benefits: [
      "Faster recovery times compared to rest-only approaches",
      "Reduced risk of re-injury through biomechanical correction",
      "Improved athletic performance and range of motion",
      "Drug-free pain management throughout the recovery process",
      "Return-to-sport guidance backed by functional testing",
    ],
    imagePath: "/services/sports-injury-rehab.png",
    faqs: [
      {
        question: "How soon after an injury should I see a chiropractor?",
        answer:
          "The sooner the better. Early intervention can reduce inflammation, prevent compensatory movement patterns, and speed recovery. For acute injuries, we recommend scheduling within the first 48–72 hours. If your injury involves fractures, dislocations, or severe swelling, seek emergency care first.",
      },
      {
        question: "Can chiropractic care help prevent sports injuries?",
        answer:
          "Absolutely. Regular chiropractic care keeps your joints mobile, your muscles balanced, and your nervous system functioning optimally — all of which reduce injury risk. Many professional athletes use chiropractic care as part of their ongoing training and prevention programs.",
      },
      {
        question: "Do you work with my coach or physical therapist?",
        answer:
          "Yes, we believe in a collaborative approach. With your permission, we're happy to coordinate with your coach, trainer, or physical therapist to ensure your rehab plan integrates seamlessly with your training schedule and recovery goals.",
      },
      {
        question: "What sports injuries do you treat most often?",
        answer:
          "We commonly treat lower back strains, shoulder impingement, rotator cuff issues, IT band syndrome, runner's knee (patellofemoral pain), ankle sprains, tennis/golfer's elbow, and neck injuries. However, we treat the full range of musculoskeletal sports injuries.",
      },
      {
        question: "How long until I can return to my sport?",
        answer:
          "Return timelines vary based on injury type and severity. We use functional testing benchmarks — not just pain levels — to determine when you're truly ready. Our goal is to get you back safely, not just quickly. Mild injuries may resolve in 2–4 weeks, while more significant injuries can take 6–12 weeks.",
      },
    ],
  },
  {
    slug: "posture-correction",
    title: "Posture Correction",
    icon: FiSmile,
    shortDescription:
      "Comprehensive posture analysis using modern technology, followed by targeted corrective exercises and adjustments for lasting improvement.",
    heroSubtitle:
      "Stand taller and feel better with a personalized posture correction program built for lasting results.",
    detailedDescription: [
      "Poor posture is one of the most common yet overlooked causes of chronic pain, fatigue, and reduced quality of life. Whether it's from hours spent at a desk, prolonged phone use, or habitual slouching, postural imbalances place uneven stress on your spine, muscles, and joints — leading to pain that often worsens over time if left unaddressed.",
      "Our posture correction program begins with a thorough digital posture analysis that identifies deviations such as forward head posture, rounded shoulders, pelvic tilt, and spinal curvatures. We measure the degree of misalignment and create a visual baseline so you can track your improvement over the course of treatment.",
      "Treatment combines chiropractic adjustments to realign the spine with targeted strengthening and stretching exercises designed to retrain your postural muscles. We also provide ergonomic recommendations for your workspace, sleeping position, and daily habits. The result is not just better posture, but reduced pain, improved breathing, and increased energy throughout your day.",
    ],
    whatToExpect: [
      "Digital posture analysis with baseline measurements and photos for progress tracking",
      "Spinal examination to identify specific vertebral misalignments contributing to poor posture",
      "Chiropractic adjustments focused on restoring proper spinal curvature",
      "A personalized exercise program targeting weak postural muscles and tight compensating muscles",
      "Ergonomic assessment and recommendations for your work and home environment",
      "Regular progress evaluations with updated posture measurements",
    ],
    benefits: [
      "Reduced neck, shoulder, and back pain caused by postural strain",
      "Improved breathing capacity and oxygen flow from proper spinal alignment",
      "Increased energy and reduced fatigue throughout the day",
      "Better appearance and confidence from standing and sitting taller",
      "Prevention of long-term degenerative changes associated with poor posture",
    ],
    imagePath: "/services/posture-correction.png",
    faqs: [
      {
        question: "Can posture really be corrected in adults?",
        answer:
          "Yes. While it's easier to address postural issues in younger patients, adults of all ages can see significant improvement. The key is consistency — combining in-office adjustments with daily exercises and ergonomic changes. Most patients notice visible improvement within 4–8 weeks.",
      },
      {
        question: "How does poor posture cause pain?",
        answer:
          "Poor posture shifts your center of gravity, forcing certain muscles to overwork while others weaken. This imbalance puts extra stress on spinal joints, discs, and nerves. Over time, this leads to chronic pain in the neck, shoulders, upper back, and lower back, and can even contribute to headaches.",
      },
      {
        question: "Will I need to do exercises at home?",
        answer:
          "Yes, home exercises are a critical part of posture correction. In-office adjustments realign your spine, but strengthening exercises are what teach your body to maintain that alignment. We'll give you a simple, manageable routine that typically takes 10–15 minutes per day.",
      },
      {
        question: "How long does posture correction take?",
        answer:
          "Most patients begin noticing improvements within a few weeks, but lasting structural change typically takes 3–6 months of consistent care. The timeline depends on the severity of your postural issues, your age, and how consistently you follow your exercise program.",
      },
      {
        question: "Is tech neck a real condition?",
        answer:
          "Yes. 'Tech neck' or 'text neck' refers to the forward head posture that develops from looking down at phones, tablets, and laptops for extended periods. For every inch your head moves forward from its neutral position, the effective weight on your cervical spine increases by approximately 10 pounds. We see this frequently and treat it very effectively.",
      },
    ],
  },
  {
    slug: "sciatica-treatment",
    title: "Sciatica Treatment",
    icon: FiZap,
    shortDescription:
      "Targeted treatment for sciatic nerve pain, addressing the root cause with gentle adjustments, stretches, and decompression therapy.",
    heroSubtitle:
      "Find lasting relief from sciatic nerve pain with treatment that targets the source, not just the symptoms.",
    detailedDescription: [
      "Sciatica is a condition characterized by pain that radiates along the path of the sciatic nerve — from the lower back through the hips and buttocks and down each leg. It typically affects only one side of the body and can range from a mild ache to sharp, burning pain that makes standing or walking difficult. Numbness, tingling, and muscle weakness in the affected leg are also common.",
      "The most frequent cause of sciatica is a herniated or bulging disc pressing on the sciatic nerve root. Other causes include spinal stenosis (narrowing of the spinal canal), piriformis syndrome (tightness in the piriformis muscle), degenerative disc disease, and even pregnancy. Accurate diagnosis of the underlying cause is essential for effective treatment.",
      "Our chiropractic approach to sciatica focuses on relieving the pressure on the sciatic nerve without surgery or medication. Treatment may include spinal adjustments to correct misalignments compressing the nerve, flexion-distraction technique for disc-related sciatica, piriformis stretching and release, and spinal decompression therapy. We address the root cause to provide lasting relief, not temporary symptom masking.",
    ],
    whatToExpect: [
      "A thorough evaluation including orthopedic and neurological tests to identify the source of your sciatica",
      "Diagnostic imaging referral if needed to assess disc involvement or spinal stenosis",
      "Gentle spinal adjustments designed to relieve nerve compression without aggravating the condition",
      "Flexion-distraction or spinal decompression therapy to reduce disc pressure",
      "Targeted stretches and exercises to relieve piriformis tightness and strengthen core support",
      "A progressive treatment plan with regular reassessment to track nerve function improvement",
    ],
    benefits: [
      "Significant reduction in radiating leg pain and numbness",
      "Non-surgical, drug-free treatment approach",
      "Improved mobility and ability to perform daily activities",
      "Strengthened core and spinal support to prevent recurrence",
      "Faster recovery compared to waiting for sciatica to resolve on its own",
    ],
    imagePath: "/services/sciatica-treatment.png",
    faqs: [
      {
        question: "How do I know if I have sciatica?",
        answer:
          "Sciatica typically presents as pain that starts in the lower back or buttock and radiates down the back of one leg. The pain may be sharp, burning, or feel like an electric shock. Numbness, tingling, or weakness in the leg or foot are also common signs. If you experience these symptoms, a chiropractic evaluation can confirm the diagnosis and identify the cause.",
      },
      {
        question: "Will sciatica go away on its own?",
        answer:
          "Mild cases of sciatica sometimes resolve within a few weeks, but many cases persist or recur without proper treatment. Because sciatica is a symptom of an underlying problem — such as a disc herniation or spinal misalignment — addressing that root cause is the most reliable path to lasting relief.",
      },
      {
        question: "Is chiropractic treatment effective for sciatica?",
        answer:
          "Research supports chiropractic care as an effective treatment for sciatica. A study published in the Journal of Manipulative and Physiological Therapeutics found that spinal manipulation provided significant improvement in pain and function for patients with sciatica caused by disc herniation. Many patients avoid surgery entirely through conservative chiropractic care.",
      },
      {
        question: "How long does sciatica treatment take?",
        answer:
          "Most patients begin to feel improvement within 2–4 weeks of starting treatment. However, full resolution depends on the severity and cause. Disc-related sciatica may require 6–12 weeks of care, while piriformis-related sciatica often responds faster. We reassess regularly to ensure your treatment is progressing as expected.",
      },
      {
        question: "Can sciatica come back after treatment?",
        answer:
          "Recurrence is possible, especially if the contributing factors aren't addressed. That's why our treatment plan includes strengthening exercises, postural corrections, and lifestyle modifications to minimize the risk of future episodes. Many patients continue with periodic maintenance visits to keep their spine healthy.",
      },
    ],
  },
  {
    slug: "neck-pain-relief",
    title: "Neck Pain Relief",
    icon: FiSun,
    shortDescription:
      "Effective relief for chronic neck pain, stiffness, and tension headaches through specialized cervical adjustments and soft tissue work.",
    heroSubtitle:
      "Relieve chronic neck pain and stiffness with specialized cervical care that restores comfort and mobility.",
    detailedDescription: [
      "Neck pain is one of the most common complaints we see, affecting people of all ages and lifestyles. Whether it's caused by poor posture, sleeping position, stress, whiplash, or degenerative changes, neck pain can significantly impact your daily life — making it difficult to drive, work, exercise, or even sleep comfortably.",
      "The cervical spine (your neck) supports the weight of your head — roughly 10 to 12 pounds — and allows for an extraordinary range of motion. This combination of mobility and load-bearing makes it particularly vulnerable to injury and wear. When cervical vertebrae become misaligned, they can irritate nearby nerves and tighten surrounding muscles, creating a cycle of pain and restricted movement.",
      "Our neck pain treatment protocol uses gentle, precise cervical adjustments to restore proper alignment, combined with soft tissue techniques such as trigger point therapy and myofascial release to address muscular tension. We also evaluate your daily habits — including workstation setup, sleeping position, and phone use — and provide practical modifications that support your recovery and prevent recurrence.",
    ],
    whatToExpect: [
      "A detailed history covering your pain patterns, activities, and any prior neck injuries",
      "Careful cervical examination including palpation, range-of-motion testing, and neurological screening",
      "Gentle cervical adjustments using techniques appropriate for the sensitivity of the neck area",
      "Soft tissue therapy including trigger point release and myofascial work on neck and upper back muscles",
      "Home exercises focused on cervical stabilization and gentle stretching",
      "Ergonomic and lifestyle recommendations to address the root causes of your neck pain",
    ],
    benefits: [
      "Rapid relief from neck pain, stiffness, and associated headaches",
      "Restored range of motion for turning and tilting the head",
      "Reduced muscle tension in the neck, shoulders, and upper back",
      "Improved sleep quality without neck discomfort",
      "Practical strategies to prevent neck pain from returning",
    ],
    imagePath: "/services/neck-pain-relief.png",
    faqs: [
      {
        question: "Is it safe to have my neck adjusted?",
        answer:
          "Yes. Cervical adjustments performed by a trained chiropractor are very safe. We use gentle, specific techniques for the neck that are different from adjustments in other areas of the spine. Before any cervical adjustment, we perform a thorough examination to identify any conditions that might require a modified approach.",
      },
      {
        question: "What causes chronic neck pain?",
        answer:
          "Common causes include poor posture (especially forward head posture from computer and phone use), muscle strain from repetitive activities, degenerative disc disease, cervical osteoarthritis, and prior injuries such as whiplash. Stress and tension can also contribute significantly by causing sustained muscle contraction in the neck and shoulders.",
      },
      {
        question: "Can neck problems cause headaches?",
        answer:
          "Absolutely. Cervicogenic headaches — headaches originating from problems in the neck — are very common. Misalignments and muscle tension in the upper cervical spine can refer pain to the base of the skull, temples, and behind the eyes. Treating the neck is often the most effective way to resolve these types of headaches.",
      },
      {
        question: "How should I sleep to avoid neck pain?",
        answer:
          "We recommend sleeping on your back or side with a supportive pillow that keeps your neck in a neutral position. Avoid sleeping on your stomach, as this forces your neck into a rotated position for hours. A cervical pillow or a memory foam pillow with proper contouring can make a significant difference.",
      },
      {
        question: "How many visits will I need for neck pain?",
        answer:
          "Acute neck pain often responds well within 4–6 visits over 2–3 weeks. Chronic neck pain or conditions with underlying degenerative changes may require a longer treatment plan of 8–12 visits. After your initial evaluation, we'll give you a clear treatment recommendation with expected milestones.",
      },
    ],
  },
  {
    slug: "headache-migraine-relief",
    title: "Headache & Migraine Relief",
    icon: GiBrain,
    shortDescription:
      "Natural, drug-free relief for tension headaches and migraines. We address spinal misalignments that often trigger head pain.",
    heroSubtitle:
      "Break free from chronic headaches and migraines with natural, drug-free chiropractic treatment.",
    detailedDescription: [
      "If you suffer from frequent headaches or migraines, you know how debilitating they can be — affecting your work, relationships, and quality of life. While reaching for pain medication provides temporary relief, it doesn't address the underlying cause. Research shows that many headaches originate from dysfunction in the cervical spine (neck), making chiropractic care one of the most effective long-term solutions.",
      "Tension headaches — the most common type — are often caused by muscle tightness and joint restriction in the neck and upper back. Cervicogenic headaches are directly caused by referred pain from the cervical spine. Even migraines, which involve complex neurological processes, have been shown in clinical studies to decrease in frequency and severity with regular chiropractic adjustments.",
      "Our headache treatment approach begins with identifying the type of headache you're experiencing and its triggers. We then develop a targeted treatment plan that may include upper cervical adjustments, soft tissue therapy for the suboccipital and trapezius muscles, postural correction, and lifestyle counseling on triggers such as stress, diet, sleep, and screen time. The goal is to reduce both the frequency and intensity of your headaches over time.",
    ],
    whatToExpect: [
      "A comprehensive headache history including frequency, duration, location, triggers, and prior treatments",
      "Upper cervical and neurological examination to identify spinal contributions to your headaches",
      "Gentle adjustments focused on the upper cervical spine (C1-C2), where most headache-related dysfunction occurs",
      "Soft tissue treatment for tight muscles in the neck, base of the skull, and shoulders",
      "A headache diary and trigger identification process to help you recognize and avoid your personal triggers",
      "Progressive treatment plan with measurable reduction goals for headache frequency and intensity",
    ],
    benefits: [
      "Significant reduction in headache frequency and intensity",
      "Natural, drug-free approach with no medication side effects",
      "Treatment of the root cause rather than just masking symptoms",
      "Improved neck mobility and reduced muscle tension",
      "Better understanding of personal headache triggers for long-term management",
    ],
    imagePath: "/services/headache-migraine-relief.png",
    faqs: [
      {
        question: "Can a chiropractor really help with migraines?",
        answer:
          "Yes. Multiple clinical studies have demonstrated that chiropractic care can reduce the frequency, duration, and severity of migraines. A study in the European Journal of Neurology found that spinal manipulation was as effective as a commonly prescribed migraine medication, without the side effects. While individual results vary, many migraine patients experience meaningful improvement.",
      },
      {
        question: "How is a chiropractic approach different from taking medication?",
        answer:
          "Medications treat the symptoms of a headache after it occurs. Chiropractic care addresses the underlying mechanical and neurological dysfunction that triggers headaches in the first place. This means that over time, the headaches become less frequent and less severe — rather than simply being temporarily suppressed by medication.",
      },
      {
        question: "How often should I get adjusted for headaches?",
        answer:
          "Initially, we typically recommend 2–3 visits per week for the first few weeks to build momentum. As your headaches decrease in frequency, we taper to weekly, then bi-weekly visits. Many patients transition to monthly maintenance visits to keep their headaches at bay long-term.",
      },
      {
        question: "What types of headaches do you treat?",
        answer:
          "We treat tension headaches, cervicogenic headaches (originating from the neck), cluster headaches, and migraines. During your initial evaluation, we determine which type you're experiencing, as the treatment approach varies. If we identify a headache type that requires medical management, we'll refer you to the appropriate specialist.",
      },
      {
        question: "Are there things I can do at home to reduce headaches?",
        answer:
          "Absolutely. We provide guidance on ergonomic setup, stress management techniques, hydration, sleep hygiene, and specific stretches and exercises. Identifying and avoiding your personal triggers — whether they're certain foods, poor sleep, dehydration, or prolonged screen time — is also a major part of reducing headache frequency.",
      },
    ],
  },
  {
    slug: "prenatal-chiropractic",
    title: "Prenatal Chiropractic",
    icon: FiHeart,
    shortDescription:
      "Safe, gentle chiropractic care for expecting mothers. Reduce back pain, improve pelvic alignment, and support a more comfortable pregnancy.",
    heroSubtitle:
      "Support a healthier, more comfortable pregnancy with gentle chiropractic care designed for moms-to-be.",
    detailedDescription: [
      "Pregnancy brings remarkable changes to your body — and with them, a unique set of physical challenges. As your baby grows, your center of gravity shifts forward, your ligaments loosen due to hormonal changes, and your spine and pelvis adapt to support the increasing weight. These changes frequently lead to lower back pain, pelvic discomfort, sciatica, and difficulty sleeping — affecting up to 70% of pregnant women.",
      "Prenatal chiropractic care uses gentle, pregnancy-specific techniques to maintain proper spinal and pelvic alignment throughout each trimester. The Webster Technique, which we are certified in, is a specific chiropractic analysis and adjustment that reduces interference to the nervous system and improves pelvic biomechanics. This can help create optimal conditions for the baby's positioning as the due date approaches.",
      "All of our prenatal treatments use specialized cushioning and positioning systems that comfortably accommodate your growing belly. The techniques are gentle, safe, and specifically adapted for pregnancy. The American Pregnancy Association recognizes chiropractic care as safe throughout pregnancy, and many OB-GYNs and midwives refer patients to us for complementary care.",
    ],
    whatToExpect: [
      "A pregnancy-focused intake covering your trimester, symptoms, birth plan, and any complications",
      "Examination using pregnancy-safe assessment techniques — no X-rays or face-down positioning",
      "Adjustments on a specialized pregnancy table with drop-away panels for belly comfort",
      "The Webster Technique for optimal pelvic alignment and balance",
      "Safe stretches and exercises specifically designed for each stage of pregnancy",
      "Coordination with your OB-GYN or midwife as part of your overall prenatal care team",
    ],
    benefits: [
      "Significant reduction in pregnancy-related back and pelvic pain",
      "Improved pelvic alignment which may support optimal baby positioning",
      "Better sleep quality and overall comfort throughout pregnancy",
      "Shorter, less complicated labor and delivery (supported by research)",
      "Safe, drug-free pain relief with no risks to baby",
    ],
    imagePath: "/services/prenatal-chiropractic.png",
    faqs: [
      {
        question: "Is chiropractic care safe during pregnancy?",
        answer:
          "Yes. Chiropractic care is safe throughout all stages of pregnancy when performed by a practitioner trained in prenatal techniques. The American Pregnancy Association states that there are no known contraindications to chiropractic care during pregnancy. We use gentle, low-force techniques and specialized tables designed for pregnant patients.",
      },
      {
        question: "When during pregnancy should I start chiropractic care?",
        answer:
          "You can benefit from chiropractic care at any point during pregnancy. Many patients begin in the first trimester as a proactive measure, while others seek care in the second or third trimester when pain becomes more noticeable. Starting earlier allows us to maintain alignment as your body changes, potentially preventing issues before they develop.",
      },
      {
        question: "What is the Webster Technique?",
        answer:
          "The Webster Technique is a specific chiropractic adjustment for the sacrum (the bone at the base of your spine) that helps balance the pelvis and reduce tension in surrounding muscles and ligaments. When the pelvis is properly aligned, there is more room for the baby to develop and move into the optimal head-down position for birth.",
      },
      {
        question: "Can chiropractic care help with breech presentation?",
        answer:
          "The Webster Technique is not specifically designed to turn a breech baby, but by restoring proper pelvic balance and reducing intrauterine constraint, it can create conditions that allow the baby to move into the optimal position naturally. The technique has a high reported success rate when used for this purpose and is endorsed by the International Chiropractic Pediatric Association.",
      },
      {
        question: "How often should I see a chiropractor during pregnancy?",
        answer:
          "This varies by patient and trimester. A common schedule is once every 2–4 weeks in the first and second trimesters, increasing to weekly visits in the third trimester as your body prepares for labor. If you're experiencing significant pain, more frequent visits may be recommended initially.",
      },
      {
        question: "Will I lie face down during the adjustment?",
        answer:
          "No. We use pregnancy tables with specialized adjustable panels that accommodate your belly, allowing you to lie comfortably without any pressure on your abdomen. We also use side-lying positions and gentle seated adjustments depending on what's most comfortable for you.",
      },
    ],
  },
  {
    slug: "wellness-programs",
    title: "Wellness Programs",
    icon: FiActivity,
    shortDescription:
      "Holistic wellness plans that combine chiropractic adjustments with nutritional guidance, exercise recommendations, and lifestyle coaching.",
    heroSubtitle:
      "Achieve optimal health with a comprehensive wellness program that goes beyond pain relief.",
    detailedDescription: [
      "True wellness goes far beyond the absence of pain. Our wellness programs are designed for patients who want to optimize their overall health, prevent future problems, and maintain the progress they've achieved through treatment. These comprehensive plans integrate regular chiropractic care with nutrition, exercise, stress management, and lifestyle modifications for a holistic approach to long-term well-being.",
      "Each wellness program begins with a thorough health assessment that looks beyond your spine. We evaluate your nutritional habits, activity level, stress factors, sleep quality, and health goals. From there, we create a customized plan that might include periodic spinal adjustments, a tailored exercise program, nutritional recommendations based on your health objectives, and practical strategies for managing stress and improving sleep.",
      "Our wellness programs are ideal for patients who have completed treatment for a specific condition and want to maintain their results, active individuals who want to keep performing at their best, and anyone who wants to take a proactive approach to their health. We believe the best time to take care of your body is before something goes wrong — and our wellness programs give you the tools and support to do exactly that.",
    ],
    whatToExpect: [
      "A comprehensive wellness evaluation covering spinal health, nutrition, fitness, stress, and sleep",
      "Personalized wellness plan with clear, achievable health goals and milestones",
      "Regular maintenance adjustments on a schedule tailored to your body's needs",
      "Nutritional guidance including supplement recommendations when appropriate",
      "Exercise programming designed around your fitness level, preferences, and goals",
      "Quarterly reassessments to track progress and refine your program",
    ],
    benefits: [
      "Proactive health management that prevents problems before they start",
      "Improved energy, sleep quality, and stress resilience",
      "Maintained spinal health and reduced risk of pain recurrence",
      "Holistic approach that addresses mind, body, and lifestyle factors",
      "Ongoing professional guidance and accountability for your health goals",
    ],
    imagePath: "/services/wellness-programs.png",
    faqs: [
      {
        question: "Do I need to be in pain to benefit from a wellness program?",
        answer:
          "Not at all. In fact, our wellness programs are specifically designed for people who aren't in acute pain but want to stay that way. Just as you see a dentist for preventive cleanings — not just cavities — regular chiropractic wellness care maintains your spinal health and overall well-being before issues develop.",
      },
      {
        question: "What does a wellness visit look like?",
        answer:
          "A typical wellness visit includes a brief check-in on how you're feeling, a spinal assessment, any necessary adjustments, and a review of your exercise and nutrition plan. Visits are usually shorter than treatment visits — typically 15–20 minutes — and are scheduled at a frequency that makes sense for your body and goals.",
      },
      {
        question: "How often should I come in for wellness care?",
        answer:
          "Most wellness patients visit once every 2–4 weeks, depending on their activity level, stress, and individual needs. Some patients prefer monthly visits, while highly active individuals or those in demanding jobs may benefit from more frequent care. We'll recommend a schedule based on your assessment.",
      },
      {
        question: "Do you provide nutrition advice?",
        answer:
          "Yes. While we are not registered dietitians, we provide evidence-based nutritional guidance focused on reducing inflammation, supporting musculoskeletal health, and promoting overall wellness. This may include recommendations on anti-inflammatory foods, hydration, and targeted supplements such as omega-3s, vitamin D, and magnesium.",
      },
      {
        question: "Can my whole family participate in a wellness program?",
        answer:
          "Absolutely. We offer wellness programs for patients of all ages, from children to seniors. Family wellness is something we strongly encourage — chiropractic care benefits people at every stage of life, and establishing healthy habits early leads to better outcomes throughout life.",
      },
    ],
  },
];

export const featuredSlugs = [
  "spinal-adjustments",
  "sports-injury-rehab",
  "posture-correction",
  "wellness-programs",
];
