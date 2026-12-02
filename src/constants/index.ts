export const projects = [
  {
    title: "SiteAssist",
    slug: "siteassist",
    subtitle:
      "Building the administrative foundation of an AI-powered support platform.",
    description:
      "An AI-powered customer support platform that helps businesses deploy AI agents and manage customer interactions through a centralized system.",

    overview: `
      SiteAssist is designed to help businesses manage AI-powered customer support
      operations. As businesses scale their AI agents and customer base, they need
      reliable administrative tools to manage users, purchases, refunds, and team
      collaboration.

      I contributed to building the administrative experience behind the platform,
      focusing on simplifying operational workflows and establishing a structured
      interface for managing these essential activities.
    `,

    contributions: [
      {
        title: "Administrative Dashboard",
        description:
          "Designed and developed interfaces for managing platform users, providing administrators with a centralized view of customer information and operations.",
      },
      {
        title: "Purchase & Refund Management",
        description:
          "Built management interfaces for customer purchases and refunds, making essential financial operations accessible through the admin panel.",
      },
      {
        title: "Team Collaboration",
        description:
          "Implemented collaboration-related administrative workflows to support team-based platform management.",
      },
      {
        title: "Email Invitations",
        description:
          "Integrated Resend to handle email invitations, supporting team onboarding and communication.",
      },
      {
        title: "Project Foundation",
        description:
          "Contributed to the initial application boilerplate and project setup, helping establish the foundation for further development.",
      },
    ],

    technicalDetails: {
      architecture:
        "A centralized administrative interface connected to the platform's core management workflows.",
      implementation: [
        "Structured administrative interfaces around user and operational management.",
        "Integrated Resend for transactional email and invitation workflows.",
        "Helped establish the initial application boilerplate.",
      ],
    },

    challenges: [
      {
        title: "Managing Multiple Administrative Workflows",
        description:
          "Bringing user management, purchases, refunds, and collaboration into one interface required a consistent approach to organizing different operational activities.",
        solution:
          "Organized the administrative experience around clearly separated management workflows while maintaining a consistent interface.",
      },
    ],

    outcome: {
      title: "Live Customer-Facing Product",
      description:
        "Contributed to the administrative foundation of a live AI-powered customer support platform.",
    },

    tags: ["Admin UI", "AI Agents", "Resend"],
    image: "/siteassist-preview.svg",
    link: "https://siteassist.io/",
    linkLabel: "Visit SiteAssist",
  },

  {
    title: "PostMind",
    slug: "postmind",
    subtitle: "Bringing AI-assisted social media writing to mobile.",
    description:
      "An AI-powered mobile writing assistant that helps creators generate social media posts, threads, and replies.",

    overview: `
      PostMind is designed to make social media content creation faster and more
      accessible. Writing engaging posts, developing threads, and responding to
      conversations can become repetitive and time-consuming for content creators.

      The application uses AI to simplify these workflows, allowing users to
      generate and refine content directly from their mobile devices.

      I worked on the React Native application, focusing on the writing experience
      and integrating OpenAI to power its content-generation capabilities.
    `,

    contributions: [
      {
        title: "Mobile Writing Experience",
        description:
          "Designed and developed the React Native interface for the core content creation experience, focusing on making writing workflows intuitive and accessible.",
      },
      {
        title: "AI Content Generation",
        description:
          "Integrated OpenAI to enable AI-powered content generation directly within the mobile application.",
      },
      {
        title: "Post Generation",
        description:
          "Implemented the writing workflow for generating individual social media posts based on user input.",
      },
      {
        title: "Thread Generation",
        description:
          "Built the interface and workflow for generating connected posts, helping users develop longer-form social media content.",
      },
      {
        title: "Reply Generation",
        description:
          "Developed functionality for generating replies, extending AI assistance beyond original content creation.",
      },
    ],

    technicalDetails: {
      architecture:
        "A React Native mobile application integrating OpenAI for AI-assisted content generation, alongside dedicated monetization infrastructure.",
      implementation: [
        "Built the mobile writing interface using React Native.",
        "Integrated OpenAI for generating posts, threads, and replies.",
        "Worked with the application's monetization stack, which includes Stripe and RevenueCat.",
      ],
    },

    challenges: [
      {
        title: "Making AI Writing Feel Native",
        description:
          "AI generation needs to fit naturally into a writing workflow rather than feel like a disconnected chatbot experience.",
        solution:
          "Focused on dedicated writing interfaces and content-specific generation workflows for posts, threads, and replies.",
      },
    ],

    outcome: {
      title: "Shipped on the App Store",
      description:
        "Contributed to a published iOS application bringing AI-assisted social media writing to mobile users.",
    },

    tags: ["React Native", "OpenAI", "Stripe", "RevenueCat"],
    image: "/postmind-preview.svg",
    link: "https://apps.apple.com/us/app/postmind-ai-tweet-x-posts/id6473770693",
    linkLabel: "View PostMind on the App Store",
  },

  {
    title: "Sonkhipto News",
    slug: "sonkhipto-news",
    subtitle:
      "Automating news aggregation and making information easier to consume.",
    description:
      "A mobile news aggregation platform that combines automated content collection, AI-generated summaries, and push notifications.",

    overview: `
      Sonkhipto is built around a simple idea: staying informed should not require
      spending hours reading lengthy news articles.

      The platform collects news from external sources and presents information
      through concise AI-generated summaries, making it easier for users to keep
      up with current events.

      I worked on the content aggregation infrastructure, developing the scraping
      pipeline and scheduled jobs responsible for collecting and maintaining
      updated news content. The broader product also includes a React Native
      mobile application.
    `,

    contributions: [
      {
        title: "News Scraping Pipeline",
        description:
          "Developed a web scraping solution using Cheerio to extract news content from external websites and prepare it for the application's content pipeline.",
      },
      {
        title: "Backend Infrastructure",
        description:
          "Built the scraping service using Next.js, establishing the backend foundation for collecting and processing news content.",
      },
      {
        title: "Automated Scheduling",
        description:
          "Implemented scheduled cron jobs to periodically execute scraping tasks, reducing the need for manual content collection.",
      },
      {
        title: "Database Integration",
        description:
          "Used PostgreSQL to support persistent storage for the application's collected news content.",
      },
      {
        title: "Mobile Application",
        description:
          "Contributed to the React Native application that delivers aggregated news and AI-generated summaries to users.",
      },
      {
        title: "Content Delivery",
        description:
          "Worked within the broader product experience that uses AI summaries and push notifications to make news consumption more convenient.",
      },
    ],

    technicalDetails: {
      architecture:
        "A scheduled content aggregation pipeline connected to PostgreSQL and a React Native mobile application.",
      implementation: [
        "Used Cheerio to parse HTML and extract news content.",
        "Developed the scraping service using Next.js.",
        "Configured cron jobs for recurring content collection.",
        "Used PostgreSQL for persistent content storage.",
        "Connected the content infrastructure to the mobile application.",
      ],
    },

    challenges: [
      {
        title: "Automating Recurring Content Collection",
        description:
          "Keeping a news feed updated requires recurring content collection without depending on manual execution.",
        solution:
          "Implemented scheduled cron jobs to automate the scraping process and maintain a recurring content collection workflow.",
      },
      {
        title: "Extracting Structured Content from Websites",
        description:
          "News websites expose content through HTML structures that need to be parsed before the information can be stored and processed.",
        solution:
          "Used Cheerio to parse HTML documents and extract relevant news content for the application's pipeline.",
      },
    ],

    outcome: {
      title: "Shipped on the App Store",
      description:
        "Contributed to a published iOS news application combining automated aggregation, AI-assisted summaries, and mobile notifications.",
    },

    tags: ["React Native", "Next.js", "PostgreSQL", "Cheerio"],
    image: "/sonkhipto-preview.svg",
    link: "https://apps.apple.com/us/app/sonkhipto/id6477333889",
    linkLabel: "View Sonkhipto on the App Store",
  },

  {
    title: "Tree Life Detection",
    slug: "tree-life-detection",
    subtitle: "Connecting computer vision with a real-time robotics pipeline.",
    description:
      "A ROS 2 and YOLO-based computer vision system designed to detect trees from live camera streams for a robotics platform.",

    overview: `
      Tree Life Detection is a computer vision project developed as part of
      MIST Mongol Barota, a robotics initiative focused on developing autonomous
      and intelligent robotic systems.

      The project focuses on detecting trees using a deep learning model operating
      on incoming camera frames. Instead of processing only static images, the
      goal was to establish a continuous detection pipeline capable of receiving
      camera data, running inference, and producing annotated visual output.

      I developed the camera-to-detection pipeline, connecting ROS 2 camera
      streams with a YOLO-based detection system.
    `,

    contributions: [
      {
        title: "ROS 2 Camera Integration",
        description:
          "Established the communication pipeline for receiving camera image messages through ROS 2 topics.",
      },
      {
        title: "Image Conversion",
        description:
          "Used CvBridge to convert ROS image messages into OpenCV-compatible image frames for further processing.",
      },
      {
        title: "Computer Vision Processing",
        description:
          "Integrated OpenCV into the pipeline to handle incoming image frames and prepare them for object detection.",
      },
      {
        title: "YOLO Object Detection",
        description:
          "Integrated a YOLO-based detection model to identify trees from incoming camera frames.",
      },
      {
        title: "Detection Visualization",
        description:
          "Processed model predictions and generated annotated frames containing detection bounding boxes and labels.",
      },
      {
        title: "Pipeline Integration",
        description:
          "Connected camera input, image conversion, model inference, and visualization into a continuous ROS 2 workflow.",
      },
    ],

    technicalDetails: {
      architecture:
        "A modular ROS 2 computer vision pipeline connecting camera image topics, CvBridge, OpenCV, and YOLO inference.",
      implementation: [
        "Subscribed to ROS 2 camera image topics.",
        "Converted sensor messages into OpenCV frames using CvBridge.",
        "Processed incoming frames with OpenCV.",
        "Ran YOLO inference to identify tree objects.",
        "Generated annotated visual output containing detection results.",
      ],
    },

    challenges: [
      {
        title: "Connecting ROS 2 with Computer Vision",
        description:
          "ROS 2 camera messages and OpenCV image processing use different image representations, requiring a reliable conversion layer.",
        solution:
          "Used CvBridge to convert incoming ROS image messages into frames compatible with OpenCV and the detection pipeline.",
      },
      {
        title: "Building a Continuous Detection Pipeline",
        description:
          "The system needed to process incoming camera frames continuously rather than operate as a one-time image detection script.",
        solution:
          "Connected camera subscriptions, image processing, YOLO inference, and visualization into a continuous processing workflow.",
      },
    ],

    outcome: {
      title: "Working Camera-to-Detection Pipeline",
      description:
        "Established a functional ROS 2 and YOLO detection pipeline, providing a foundation for integrating tree detection into the broader MIST Mongol Barota robotics system.",
    },

    tags: ["ROS 2", "OpenCV", "YOLO", "Python"],
    image: "/tree-life-preview.webp",
    link: "https://github.com/ismailone23/tree_life_detection",
    linkLabel: "Read the tree-detection architecture on GitHub",
  },
];
