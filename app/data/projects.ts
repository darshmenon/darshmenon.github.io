export interface Project {
    id: string;
    title: string;
    description: string;
    tags: string[];
    link: string;
    github?: string;
    image?: string;
}

export const projects: Project[] = [
    {
        id: "robocloud-hub",
        title: "RoboCloud Hub",
        image: "/assets/seo/project_robocloud.png",
        description: "A unified platform for the robotics ecosystem: 900+ learning guides, DSA & interview prep, community forums, a job board, and a marketplace. Built with React, Node.js, and Prisma.",
        tags: ["React", "Node.js", "Prisma", "PostgreSQL", "WebSockets"],
        link: "https://robocloud-dashboard.vercel.app/"
    },
    {
        id: "autonomous-pick-place",
        title: "UR3 ROS 2 Pick-and-Place",
        image: "/assets/seo/project_autonomous_pick.png",
        description: "UR robotic arm with a Robotiq 2-finger gripper for ROS 2: MoveIt 2 and MTC task pipelines, Gazebo Harmonic, Robotiq/OnRobot grippers, dual-arm support, BehaviorTree.CPP task planning, perception, LLM-driven commands, and RL policies.",
        tags: ["ROS 2", "MoveIt 2", "MTC", "PCL", "Gazebo"],
        link: "https://github.com/darshmenon/UR3_ROS2_PICK_AND_PLACE",
        github: "https://github.com/darshmenon/UR3_ROS2_PICK_AND_PLACE"
    },
    {
        id: "intelligent-navigation",
        title: "ROS 2 Autonomous Navigation Stack (rosnav)",
        image: "/assets/seo/project_navigation.png",
        description: "Full-stack ROS 2 autonomous navigation: Nav2, SLAM Toolbox, RTAB-Map 3D SLAM, and Gazebo Harmonic, with multi-robot fleet coordination, collaborative loop closure, coordinated frontier exploration, and an MPPI controller.",
        tags: ["ROS 2", "Nav2", "SLAM Toolbox", "RTAB-Map", "Multi-Robot"],
        link: "https://github.com/darshmenon/rosnav",
        github: "https://github.com/darshmenon/rosnav"
    },
    {
        id: "quadruped-robotics-stack",
        title: "Quadruped Robotics Stack (Unitree Go2)",
        image: "/assets/seo/project_quadruped.png",
        description: "Unitree Go2 quadruped robot dog: RL locomotion training in MuJoCo and Gazebo Harmonic, ROS 2 CHAMP and Quad-SDK NMPC walking controllers, a PPO policy, stair climbing, 3D LiDAR SLAM with RKO-LIO odometry, and multi-terrain worlds.",
        tags: ["ROS 2", "Reinforcement Learning", "MuJoCo", "Gazebo", "Quadruped"],
        link: "https://github.com/darshmenon/quadruped-robotics-stack",
        github: "https://github.com/darshmenon/quadruped-robotics-stack"
    },
    {
        id: "rl-mobile-pick-place",
        title: "Mobile Manipulator Pick-and-Place (RL)",
        image: "/assets/seo/project_mobile_pick.png",
        description: "Mobile manipulator pick-and-place via reinforcement learning: a UR3 arm on a differential-drive base, learned with TQC RL, plus a whole-body controller baseline and BC/DAgger, in Gazebo/ROS 2 and MuJoCo.",
        tags: ["ROS 2", "Reinforcement Learning", "TQC", "Gazebo", "Mobile Manipulation"],
        link: "https://github.com/darshmenon/pickplace-rl-mobile-manipulator",
        github: "https://github.com/darshmenon/pickplace-rl-mobile-manipulator"
    },
    {
        id: "ur-arm-rl",
        title: "UR Arm RL (MuJoCo)",
        image: "/assets/seo/project_ur_arm_rl.png",
        description: "Reinforcement learning environment for UR5e arms with MuJoCo 3: SAC training for reach, pick-and-place, and symmetric multi-arm cooperative tasks, with a ROS 2 policy node for Gazebo deployment.",
        tags: ["MuJoCo", "Reinforcement Learning", "SAC", "ROS 2", "UR5e"],
        link: "https://github.com/darshmenon/ur-arm-rl",
        github: "https://github.com/darshmenon/ur-arm-rl"
    },
    {
        id: "rl-bipedal-walking",
        title: "Humanoid RL: Bipedal Locomotion (Unitree H1)",
        image: "/assets/seo/project_bipedal.png",
        description: "Reinforcement learning framework for bipedal humanoid locomotion, combining MuJoCo training with ROS 2 Humble deployment. Policies transfer sim-to-real via domain randomization and system identification.",
        tags: ["ROS 2", "MuJoCo", "Reinforcement Learning", "Sim-to-Real", "Humanoid"],
        link: "https://github.com/darshmenon/rl-bipedal-walking",
        github: "https://github.com/darshmenon/rl-bipedal-walking"
    },
    {
        id: "perch",
        title: "PERCH: UAV-UGV Cooperative Homing",
        image: "/assets/seo/project_perch.png",
        description: "A simulated quadcopter UAV that flies an autonomous survey mission (RGB capture, depth-based coverage mapping, payload drop) and lands on a patrolling UGV it detects via an ArUco marker.",
        tags: ["ROS 2", "UAV", "Gazebo", "Computer Vision", "Autonomy"],
        link: "https://github.com/darshmenon/perch",
        github: "https://github.com/darshmenon/perch"
    },
    {
        id: "multi-robot-fleet",
        title: "Multi-Robot Fleet Management (ROS 2)",
        description: "ROS 2 monorepo for fleet management of AMRs and UR3 mobile manipulators: Open-RMF fleet coordination, MoveIt 2, Nav2, and SmolVLA AI inference.",
        tags: ["ROS 2", "Open-RMF", "Nav2", "MoveIt 2", "Fleet Management"],
        link: "https://github.com/darshmenon/multi-robot-fleet-ros2",
        github: "https://github.com/darshmenon/multi-robot-fleet-ros2"
    },
    {
        id: "ros2-doctor-tools",
        title: "ROS 2 Doctor Tools",
        description: "A suite of read-only diagnostic tools for finding why a ROS 2 robot fails: nav2_doctor, armdoc, slam_doctor and percept_doctor, plus fault injection, run scoring, and an MCP server so AI assistants can run the checks.",
        tags: ["ROS 2", "Nav2", "SLAM", "Diagnostics", "MCP"],
        link: "https://github.com/darshmenon/ros2-doctor-tools",
        github: "https://github.com/darshmenon/ros2-doctor-tools"
    },
    {
        id: "ctrlbench",
        title: "ctrlbench: C++ vs Python Arm Control",
        description: "Measured timings of C++ versus Python for robot arm control on a UR3: inverse kinematics, impedance control, and ROS 2 nodes.",
        tags: ["C++", "Python", "ROS 2", "UR3", "Benchmarking"],
        link: "https://github.com/darshmenon/ctrlbench",
        github: "https://github.com/darshmenon/ctrlbench"
    },
    {
        id: "arm-analysis-tools",
        title: "Robot Arm Analysis Tools",
        description: "Small tools for checking a robot arm's work: trajlens flags jerks and limit violations in a path, forcetrace turns force logs into jam warnings, and reachlens maps reachable workspace with MuJoCo.",
        tags: ["Python", "MuJoCo", "Motion Planning", "Force Control", "Tools"],
        link: "https://github.com/darshmenon/trajlens",
        github: "https://github.com/darshmenon/trajlens"
    },
    {
        id: "ros2-checkers",
        title: "ROS 2 and Simulation Checkers",
        description: "Small read-only checkers and benchmarks: graspdoc for failed pick-and-place trials, mjcf_doctor for MuJoCo models, slam_score and vslam_preflight for SLAM runs, lidar_imu_check, run_hygiene, and nav_bench_kit with nav_explore_eval for navigation and exploration benchmarks.",
        tags: ["ROS 2", "SLAM", "MuJoCo", "Benchmarking", "Tools"],
        link: "https://github.com/darshmenon/graspdoc",
        github: "https://github.com/darshmenon/graspdoc"
    }
];
