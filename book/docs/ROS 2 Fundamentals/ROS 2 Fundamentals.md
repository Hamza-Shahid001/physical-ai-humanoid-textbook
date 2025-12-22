# ROS 2 Fundamentals

## 1. Introduction to ROS 2

ROS 2 (Robot Operating System 2) is an open-source middleware and framework designed for building scalable, modular, and reliable robotic systems. It is the successor to ROS 1 and addresses many limitations related to real-time performance, security, multi-robot communication, and production deployment.

ROS 2 is not an operating system in the traditional sense. Instead, it provides a collection of tools, libraries, and conventions that simplify the development of robot applications across simulation, research, and real-world deployment.

---

## 2. Why ROS 2?

ROS 1 was widely adopted in academia and research but had several constraints:
- Limited real-time support
- Weak security model
- Centralized master node (single point of failure)
- Poor support for multi-robot and distributed systems

ROS 2 was designed to overcome these challenges by:
- Using DDS (Data Distribution Service) for communication
- Supporting real-time and embedded systems
- Enabling decentralized discovery (no ROS master)
- Providing built-in security features

---

## 3. Key Design Goals of ROS 2

ROS 2 is built around the following core design goals:

- **Modularity**: Systems can be composed of reusable components
- **Scalability**: Suitable for single robots to large robot fleets
- **Real-Time Capability**: Supports deterministic execution
- **Security**: Authentication, encryption, and access control
- **Cross-Platform**: Runs on Linux, Windows, and macOS
- **Production Readiness**: Designed for industry-grade deployment

---

## 4. ROS 2 Architecture Overview

At a high level, ROS 2 applications are composed of:

- Nodes
- Topics
- Services
- Actions
- Parameters

Each of these entities communicates using DDS as the underlying middleware.

### 4.1 Nodes

A **node** is a single executable that performs a specific task. Examples include:
- Reading sensor data
- Controlling motors
- Running perception or planning algorithms

Nodes are designed to be small and modular, allowing systems to be distributed across multiple processes or machines.

### 4.2 DDS Middleware

ROS 2 uses DDS (Data Distribution Service) for communication. DDS provides:
- Peer-to-peer discovery
- Quality of Service (QoS) policies
- Reliable and real-time data delivery

Different DDS implementations can be used (Fast DDS, Cyclone DDS, Connext DDS), allowing flexibility based on system requirements.

---

## 5. Communication Mechanisms in ROS 2

### 5.1 Topics

Topics implement a **publish–subscribe** communication model.

- Publishers send messages to a topic
- Subscribers receive messages from that topic
- Communication is asynchronous and loosely coupled

Use cases:
- Sensor data streaming
- Robot state updates

### 5.2 Services

Services provide **request–response** communication.

- A client sends a request
- A server processes the request and returns a response

Use cases:
- Triggering actions
- Configuration changes

### 5.3 Actions

Actions are used for **long-running tasks** that provide feedback.

- Goal is sent by the client
- Server provides periodic feedback
- Result is returned when complete

Use cases:
- Navigation goals
- Manipulator motions

---

## 6. ROS 2 Parameters

Parameters are key–value pairs associated with nodes.

- Used for configuration
- Can be dynamically updated at runtime
- Support type safety

Examples:
- Control gains
- Sensor calibration values

---

## 7. Packages and Workspaces

### 7.1 ROS 2 Packages

A **package** is the basic unit of software organization in ROS 2. It may contain:
- Nodes
- Libraries
- Configuration files
- Launch files

### 7.2 Workspaces

A **workspace** is a directory that contains multiple packages.

Common structure:
- `src/` – source packages
- `build/` – build artifacts
- `install/` – installed files
- `log/` – build and runtime logs

---

## 8. Build System: colcon

ROS 2 uses **colcon** as its build tool.

Features:
- Builds multiple packages simultaneously
- Supports CMake, Python, and mixed-language projects
- Integrates with ROS 2 dependency management

---

## 9. Launch System

ROS 2 uses Python-based launch files to:
- Start multiple nodes
- Configure parameters
- Define namespaces and remappings

Benefits:
- Dynamic and programmable
- Suitable for complex systems

---

## 10. Quality of Service (QoS)

QoS policies allow developers to control communication behavior.

Common QoS settings:
- Reliability (Best Effort / Reliable)
- Durability
- History and depth
- Deadline and lifespan

QoS is critical for:
- Real-time systems
- Sensor data tuning
- Network-constrained environments

---

## 11. Security in ROS 2

ROS 2 includes built-in security features based on DDS-Security:

- Node authentication
- Encrypted communication
- Access control policies

Security is optional but essential for:
- Industrial robots
- Networked robot fleets
- Safety-critical systems

---

## 12. Simulation and Visualization

ROS 2 integrates with popular tools:

- **Gazebo / Ignition** for simulation
- **RViz 2** for visualization

These tools enable:
- Testing algorithms before deployment
- Visual debugging of robot behavior

---

## 13. Common ROS 2 Use Cases

- Mobile robotics
- Autonomous vehicles
- Industrial automation
- Service robots
- Research and education

---

## 14. ROS 2 vs ROS 1 (Summary)

| Feature | ROS 1 | ROS 2 |
|------|------|------|
| Middleware | Custom TCPROS | DDS |
| Real-Time | Limited | Supported |
| Security | External | Built-in |
| Multi-Robot | Limited | Native |
| Production | Research-focused | Industry-ready |

---

## 15. Conclusion

ROS 2 provides a modern, secure, and scalable framework for developing robotic systems. Understanding its fundamentals—nodes, communication models, DDS, and tooling—is essential for building robust robots suitable for both research and real-world deployment.

This foundation enables advanced topics such as navigation, perception, manipulation, and multi-robot coordination in later chapters.

