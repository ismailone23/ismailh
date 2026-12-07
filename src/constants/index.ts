export type Project = {
  title: string;
  slug: string;
  subtitle: string;
  description: string;
  overview: string;
  contributions: { title: string; description: string }[];
  challenges?: { title: string; description: string; solution: string }[];
  tags: string[];
  /** Only set when the project has an interface to show. */
  image?: string;
  /** One-line résumé of what the project ended up being. */
  outcome?: { title: string; description: string };
  link: string;
  linkLabel: string;
  /** Source code, when `link` points somewhere else (e.g. a live site). */
  repo?: string;
};

export const projects: Project[] = [
  {
    title: "SiteAssist",
    slug: "siteassist",
    subtitle: "Admin side of an AI customer support platform.",
    description:
      "A platform where businesses deploy AI support agents and manage customer conversations.",
    overview:
      "SiteAssist is an AI customer-support platform, and my work focused on its admin tools rather than the customer-facing agent. I built workflows for managing users, purchases, refunds, and teams, plus email invitations sent through Resend.",
    contributions: [
      {
        title: "Admin dashboard",
        description:
          "Built the screens for viewing and managing platform users.",
      },
      {
        title: "Purchases and refunds",
        description:
          "Built the admin screens for customer purchases and refunds.",
      },
      {
        title: "Teams",
        description: "Implemented the admin workflows for managing teams.",
      },
      {
        title: "Email invitations",
        description: "Added team invitations by email using Resend.",
      },
      {
        title: "Project setup",
        description: "Helped set up the initial app boilerplate.",
      },
    ],
    tags: ["Admin UI", "AI Agents", "Resend"],
    image: "/siteassist-preview.svg",
    link: "https://siteassist.io/",
    linkLabel: "Visit SiteAssist",
  },

  {
    title: "PostMind",
    slug: "postmind",
    subtitle: "AI writing assistant for social media, on mobile.",
    description:
      "A mobile app that generates social media posts, threads and replies.",
    overview:
      "PostMind helps creators write posts, threads, and replies on mobile. I built its React Native writing screens and connected them to OpenAI, with a separate generation flow for each content type. I also worked with the app's Stripe and RevenueCat payment setup.",
    contributions: [
      {
        title: "Writing interface",
        description: "Built the React Native screens for creating content.",
      },
      {
        title: "OpenAI integration",
        description: "Connected the app to OpenAI for generating text.",
      },
      {
        title: "Posts, threads and replies",
        description:
          "Implemented a separate generation flow for each of the three.",
      },
      {
        title: "Payments",
        description: "Worked with the app's Stripe and RevenueCat setup.",
      },
    ],
    tags: ["React Native", "OpenAI", "Stripe", "RevenueCat"],
    image: "/postmind-preview.svg",
    link: "https://apps.apple.com/us/app/postmind-ai-tweet-x-posts/id6473770693",
    linkLabel: "View on the App Store",
  },

  {
    title: "Sonkhipto News",
    slug: "sonkhipto-news",
    subtitle: "News app with AI summaries.",
    description:
      "A mobile news app that collects articles automatically and shows short AI-generated summaries.",
    overview:
      "Sonkhipto gathers articles from news sites and presents short AI-generated summaries, with push notifications. I built a scheduled Next.js scraper using Cheerio, stored collected articles in PostgreSQL, and contributed to the React Native app.",
    contributions: [
      {
        title: "Scraper",
        description:
          "Built a Next.js service that uses Cheerio to pull articles from news sites.",
      },
      {
        title: "Scheduled jobs",
        description: "Set up cron jobs so scraping runs on its own.",
      },
      {
        title: "Storage",
        description: "Stored the collected articles in PostgreSQL.",
      },
      {
        title: "Mobile app",
        description: "Contributed to the React Native app.",
      },
    ],
    tags: ["React Native", "Next.js", "PostgreSQL", "Cheerio"],
    image: "/sonkhipto-preview.svg",
    link: "https://apps.apple.com/us/app/sonkhipto/id6477333889",
    linkLabel: "View on the App Store",
  },

  {
    title: "Tree Life Detection",
    slug: "tree-life-detection",
    subtitle: "Live tree detection from a robot's camera.",
    description:
      "A ROS 2 and YOLO pipeline that detects trees in a live camera stream.",
    overview:
      "Built for MIST Mongol Barota, our university robotics team, this ROS 2 pipeline detects trees from the robot's live camera. CvBridge converts ROS image messages into OpenCV frames, YOLO detects trees in each frame, and the output marks detections with bounding boxes and labels.",
    contributions: [
      {
        title: "Camera input",
        description: "Subscribed to ROS 2 camera image topics.",
      },
      {
        title: "Image conversion",
        description: "Used CvBridge to turn ROS messages into OpenCV frames.",
      },
      {
        title: "Detection",
        description: "Ran a YOLO model on each frame to find trees.",
      },
      {
        title: "Output",
        description: "Drew bounding boxes and labels on the frames.",
      },
    ],
    tags: ["ROS 2", "OpenCV", "YOLO", "Python"],
    image: "/tree-life-preview.webp",
    link: "https://github.com/ismailone23/tree_life_detection",
    linkLabel: "View on GitHub",
  },

  {
    title: "Ticket Simulator",
    slug: "ticket-sim",
    subtitle: "A hobby project exploring reliable ticketing systems.",
    description:
      "A personal project, not a public booking service, focused on authentication, role-based access, payments, idempotency, and CI/CD.",
    overview:
      "Ticket Simulator is a personal hobby project, not a public ticketing service. I used a train-booking scenario to focus on authentication, role-based access control, payment workflows, idempotent operations, and CI/CD. The seat map and booking flow provide a realistic context for exercising those systems; they are not the project's main goal.",
    contributions: [
      {
        title: "Seat selection",
        description:
          "A coach map that shows each seat as free, your pick, being paid for by someone else, or booked.",
      },
      {
        title: "Seat holds",
        description:
          "Selected seats are held for 15 minutes during payment so they can't be double-booked.",
      },
      {
        title: "Group tickets",
        description: "One QR code boards a group of up to four passengers.",
      },
      {
        title: "API",
        description:
          "Built the backend with Hono on Bun, in a Turborepo and pnpm monorepo with shared packages.",
      },
      {
        title: "Authentication",
        description:
          "Email and password sign-in plus email OTP using better-auth, with Resend sending the emails.",
      },
      {
        title: "Data",
        description: "PostgreSQL with Drizzle ORM, plus Redis.",
      },
    ],
    image: "/ticket_sim.gif",
    challenges: [
      {
        title: "Two people picking the same seat",
        description:
          "Holding a seat means checking it's free and then reserving it. With a few hundred people buying at once, both checks could pass before either write landed, and one seat sold twice.",
        solution:
          "The hold runs in one Postgres transaction that locks the chosen rows with FOR UPDATE in a fixed seat-number order (so parallel requests can't deadlock) and re-checks they are still free. Whoever gets the lock books; everyone else gets a 409 and an updated map. A 50-user race test that fires the same three seats in opposite orders ends with exactly one winner.",
      },
      {
        title: "Holding seats while the payment happens",
        description:
          "A hold that lives forever takes seats off sale, but a hold that ends too early lets a seat be sold while someone is still on Stripe's page. Stripe also refuses a checkout window shorter than 30 minutes.",
        solution:
          "Seats are held for 15 minutes, and starting payment extends the hold to 32 minutes, with the Stripe session expiring a minute before it. A cleanup job sweeps expired holds in batches using SKIP LOCKED, so it can run on every worker at once without waiting on a live checkout, frees the seats and pushes the change to watching browsers.",
      },
      {
        title: "Money arriving after the hold is gone",
        description:
          "Networks retry, users double-click, and a webhook can land after the 32 minutes ran out and the seats were resold. Charging twice, or selling a seat twice, both have to be impossible.",
        solution:
          "Every hold carries an Idempotency-Key with a unique index, retried holds return the first order, and the Stripe session reuses the payment id as its idempotency key. Fulfilment is transactional: it re-validates the order, the seats and the charged amount, creates at most one ticket per order, and if the seats were released meanwhile it flags a full refund instead of booking.",
      },
      {
        title: "A live seat map for everyone",
        description:
          "Polling a full coach map from every open tab would hammer the API exactly when it's busiest, which is during a ticket rush.",
        solution:
          "The map comes over SSE: one snapshot on connect, then only the seats that changed, fanned out from Postgres through Redis pub/sub with one subscriber per worker. Payloads are packed into compact arrays and hot reads are memoised in-process for a couple of seconds, so a rush of identical searches costs one query.",
      },
    ],
    tags: ["Hono", "Bun", "PostgreSQL", "Redis", "Drizzle", "better-auth"],
    link: "https://ticket-sim.ismailh.dev/",
    linkLabel: "Visit live demo",
    repo: "https://github.com/ismailone23/ticket-sim",
  },

  {
    title: "Mini Shell",
    slug: "mini-shell",
    subtitle: "A command-line shell built from scratch.",
    description: "A small shell written from scratch to learn how shells work.",
    overview:
      "Mini Shell is a small C++ command-line shell built to explore how shells run programs. It splits input on ';' and '&', uses fork to create a process, execvp to launch each program, and waitpid to wait for it to finish. Its parsing is intentionally limited, so it focuses on the core command loop rather than full shell compatibility; the Windows path is still a stub.",
    contributions: [
      {
        title: "Prompt and input",
        description:
          "A REPL loop that reads a line, prints a prompt built from the current folder, and exits on EOF or exit.",
      },
      {
        title: "Parsing",
        description:
          "A parser that splits a line into a command and its arguments, and a refiner that cuts it into separate commands at ; and &.",
      },
      {
        title: "Execution",
        description:
          "Each command is run with fork and execvp, and the parent waits for it with waitpid.",
      },
      {
        title: "Build",
        description:
          "CMake setup with C++17 filesystem and a per-platform split between Linux and Windows.",
      },
    ],
    image: "/mini_shell.webp",
    tags: ["C++", "POSIX", "CMake"],
    link: "https://github.com/ismailone23/mini-shell",
    linkLabel: "View on GitHub",
  },

  {
    title: "Rover Sim",
    slug: "rover-sim",
    subtitle: "Simulation of our URC rover.",
    description:
      "A Gazebo Harmonic and ROS 2 Jazzy simulation of the team's rover, for testing autonomy and the arm before the hardware is ready.",
    overview:
      "A simulated version of our University Rover Challenge rover, built in Gazebo Harmonic on ROS 2 Jazzy. There were no CAD files, so the model comes from tape measurements. It has a skid-steer base, a 5-DOF arm with a gripper, a ZED-like RGB-D camera, an IMU and a noisy GPS. Every node talks through the team's topic contract, so the same logic runs on the real rover.",
    contributions: [
      {
        title: "Test world",
        description:
          "A URC course with rocks, a 15° ramp, two 20 cm AR posts and the rock pick hammer.",
      },
      {
        title: "Rover model",
        description:
          "A four-wheel skid-steer base, a 5-DOF arm with a two-finger gripper, and the sensors mounted in the URDF.",
      },
      {
        title: "Driving",
        description:
          "Keyboard teleop, gamepad teleop for driving and the arm, and a RadioMaster TX16S radio. Release the button and it stops.",
      },
      {
        title: "Arm IK",
        description:
          "Send a target point or pose in any TF frame and the arm solves for the joints, refusing poses it can't reach or that would hit the rover.",
      },
      {
        title: "Terrain filter",
        description:
          "Turns the ZED's depth and the 2D lidar into drivable ground and obstacle points for Nav2's costmaps.",
      },
      {
        title: "Autonomous mission",
        description:
          "Drives GPS waypoints through Nav2, finds the AR tags, and stops on sensor loss, operator takeover or E-stop.",
      },
      {
        title: "Real rover path",
        description:
          "MAVROS and a Here3 GPS drive the same mission code on the Jetson through the same topics.",
      },
    ],
    challenges: [
      {
        title: "Slopes that look like walls",
        description:
          "Nav2's costmaps filter by height in a flat frame, so the 15° ramp reads as a wall, and the lidar sees every slope as a ring of obstacles. The rover would refuse to drive its own course.",
        solution:
          "I built a terrain filter that levels the ZED's depth points with the IMU's roll and pitch, then follows the ground outwards in 120 sectors and treats what sticks out of it or drops away from it as an obstacle. The lidar and ZED stay separate, so a low lidar hit can't clear a rock the lidar looks over.",
      },
      {
        title: "No CAD to build from",
        description:
          "The rover had no CAD files, and the arm's offsets, wheel size and mass were not measured yet, so any model risked being subtly wrong and silently mis-training the autonomy.",
        solution:
          "The model is built from tape measurements, with every guessed number marked TODO and kept in one place: the URDF, the IK config and the controller config. The skid-steer turning is tuned through one separation multiplier instead of fudging the geometry.",
      },
      {
        title: "An arm that can hit the rover",
        description:
          "A 5-DOF arm reaching for a point can drive itself into the deck, the antennas or the floor, and a clamped solution looks like success until it collides.",
        solution:
          "The IK checks joint limits, a keep-out box for the body, mast cylinders and the floor, with a 5 cm margin, and refuses the move instead of clamping it. Speed comes from a 50 Hz loop rather than message timing, and releasing the button stops the arm.",
      },
      {
        title: "Autonomy that must not run away",
        description:
          "The same rover is test-flown by hand, so a mission that keeps driving after an operator grabs the stick, or after a sensor goes quiet, is a hardware risk on the real machine.",
        solution:
          "Nav2 only drives while the mission process sends a heartbeat, and a dead mission blocks it within a second. twist_mux arbitrates between teleop and Nav2, the mission stops on a 0.5 s sensor gap, and an operator command, E-stop or Ctrl-C ends it for good rather than pausing.",
      },
    ],
    tags: ["ROS 2", "Gazebo", "Nav2", "RViz", "Python"],
    image: "/rover_sim.webp",
    link: "https://github.com/ismailone23/rover_sim",
    linkLabel: "View on GitHub",
  },
];
