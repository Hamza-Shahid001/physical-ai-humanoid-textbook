import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  // But you can create a sidebar manually
  tutorialSidebar: [
    'intro',
    'Hardware Requirements',
    {
      type: 'category',
      label: 'Chapter 1: Introduction to Physical AI',
      link: {
        type: 'doc',
        id: 'Introduction to Physical AI/Introduction to Physical AI'
      },
      items: [
          'Introduction to Physical AI/Foundations',
          'Introduction to Physical AI/Robots to Law',
          'Introduction to Physical AI/Overview',
          'Introduction to Physical AI/Sensors'
        ]
      },
    {
      type: 'category',
      label: 'Chapter 2: ROS 2 Fundamentals',
      link: {
        type: 'doc',
        id: 'ROS 2 Fundamentals/ROS 2 Fundamentals'
      },
      items: [
        'ROS 2 Fundamentals/Architecture',
        'ROS 2 Fundamentals/Building ROS 2 Packages with Python',
        'ROS 2 Fundamentals/Launch files and parameter management',
        'ROS 2 Fundamentals/Nodes, Topics, Services & Action',
          ]
    },
    {
      type: 'category',
      label: 'Chapter 3: Robot Simulation with Gazebo',
      link: {
        type: 'doc',
        id: 'Robot Simulation with Gazebo/Robot Simulation with Gazebo'
      },
      items: [
        'Robot Simulation with Gazebo/Gazebo simulation environment setup',
        'Robot Simulation with Gazebo/URDF and SDF robot description formats',
        'Robot Simulation with Gazebo/Physics simulation and sensor simulation',
        'Robot Simulation with Gazebo/Introduction to Unity for robot visualization',
      ]
    },
    {
      type: 'category',
      label: 'Chapter 4: NVIDIA Isaac Platform',
      link: {
        type: 'doc',
        id: 'NVIDIA Isaac Platform/NVIDIA Isaac Platform'
      },
      items: [
        'NVIDIA Isaac Platform/NVIDIA Isaac SDK and Isaac Sim',
        'NVIDIA Isaac Platform/AI-powered perception and manipulation',
        'NVIDIA Isaac Platform/Reinforcement learning for robot control',
        'NVIDIA Isaac Platform/Sim-to-real transfer techniques',
      ]
    },
    {
      type: 'category',
      label: 'Chapter 5: Humanoid Robot Development',
      link: {
        type: 'doc',
        id: 'Humanoid Robot Development/Humanoid Robot Development'
      },
      items: [
        'Humanoid Robot Development/Humanoid Robot Kinematics and Dynamics',
        'Humanoid Robot Development/Bipedal Locomotion and Balance Control',
        'Humanoid Robot Development/Manipulation and Grasping with Humanoid Hands',
        'Humanoid Robot Development/Natural Human-Robot Interaction Design',
      ]
    },
    {
      type: 'category',
      label: 'Chapter 6: Conversational Robotics',
      link: {
        type: 'doc',
        id: 'Conversational Robotics/Conversational Robotics'
      },
      items: [
        'Conversational Robotics/Integrating GPT Models for Conversational AI in Robots',
        'Conversational Robotics/Multi-modal Interaction Speech, Gesture, Vision',
        'Conversational Robotics/Speech Recognition and Natural Language Understanding',
      ]
    },
    {
      type: 'category',
      label: 'Assessments',
      items: [
        'Assessment/ROS 2 Package Development Project',
        'Assessment/Gazebo Simulation Implementation Project',
        'Assessment/Isaac-based Perception Pipeline',
        'Assessment/Capstone'
      ]
    }
  ]
};


export default sidebars;
