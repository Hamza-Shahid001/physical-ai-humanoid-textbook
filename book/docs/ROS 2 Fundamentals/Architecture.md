---
side_bar position: 3.8
---


# ROS 2 Architecture and Core Concepts
As physical AI systems scale in complexity, manageability becomes a primary concern. ROS 2 (Robot Operating System 2) is the industry-standard middleware designed to handle the distributed nature of modern robotics. Unlike its predecessor, ROS 2 is built from the ground up to support real-time requirements, safety-critical applications, and multi-robot systems.

## 1. The Distributed Nature of ROS 2
ROS 2 follows a decentralized architecture. Instead of one giant program controlling the robot, the system is broken into small, independent processes called Nodes.

**Modular Architecture:** Each node has a specific responsibility (e.g., one node for LiDAR processing, one for wheel control).

**The Computation Graph:** The network of nodes and the communication links between them form a "graph." Nodes can run on the same computer or across multiple computers on the same network.

## 2. The Communication Middleware (DDS)
The most significant shift from ROS 1 to ROS 2 is the use of Data Distribution Service (DDS) as the underlying communication layer.

**No Central Master:** Unlike ROS 1, which required a "Master" node to facilitate communication, ROS 2 uses DDS to allow nodes to discover each other automatically. This removes a single point of failure.

**Quality of Service (QoS):** ROS 2 allows developers to configure how data is sent. For example:

**Reliability:** Ensure every single command reaches a motor.

**Best Effort:** Deliver the latest camera frame immediately, even if a few frames are dropped.

## 3. Core Communication Paradigms
Nodes communicate using three primary patterns, each suited for different robotic tasks.

| Pattern | Type | Use Case | Example |
| --------- | ----------- | ------- | ------- |
| Topics | Many-to-Many / Async | Continuous data streams. | Streaming camera video or LiDAR scans. |
| Services | One-to-One / Sync | Quick "Question-Answer" tasks. | Checking a battery level or triggering a light. |
| Actions | Goal-oriented / Async | Long-running tasks with feedback. | "Drive to the loading dock" (reports distance left). |

## 4. Lifecycle Management and Parameters
ROS 2 introduces advanced features to ensure system reliability:

**Managed Nodes (Lifecycle):** Allows a supervisor to transition a node through states: Unconfigured, Inactive, Active, and Finalized. This ensures a robot doesn't start moving before its sensors are fully calibrated.

**Parameters:** These are local configuration variables for nodes (e.g., the speed limit of a robot). In ROS 2, parameters are handled per node, making them highly scalable.

## 5. Summary
The ROS 2 architecture is the glue of Physical AI. It provides the communication framework that allows perception (Sensors) to talk to decision-making (AI/Logic) and eventually to action (Motors). By decoupling these components through DDS, ROS 2 enables robots to be modular, resilient, and ready for real-world deployment.