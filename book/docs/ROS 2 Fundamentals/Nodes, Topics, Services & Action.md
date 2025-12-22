---
side_bar position: 3.9
---


# Nodes, Topics, Services, and Actions
In the previous chapter, we established that ROS 2 acts as the glue of Physical AI. This chapter breaks down the four functional building blocks that allow developer-written nodes to coordinate and share data across a robotic system.

## 1. Nodes: The Specialists
A Node is a single process that performs a dedicated task. By dividing a complex robot into many small nodes, the system becomes modular and fault-tolerant.

**Responsibility:** One node might handle the camera driver, another performs object detection, and a third controls the wheel motors.

**Decoupling:** Nodes are independent; if the "Vision Node" crashes, the "Safety Sensor Node" can still tell the "Motor Node" to stop.

**Analogy:** Think of a restaurant. One node is the Waiter, another is the Chef, and another is the Dishwasher. They work together but have separate roles.

## 2. Topics: The Continuous Stream
Topics follow a Publisher-Subscriber model. They are used for continuous, high-frequency data where "losing" one message is less important than receiving the latest data.

*Direction:* Unidirectional (One-way).

*Relationship:* Many-to-Many (One camera can publish to multiple recording and processing nodes).

*Use Case:* LiDAR scans, battery levels, or camera images.

## 3. Services: The Direct Question
Services follow a Request-Response model. They are intended for quick, atomic tasks that require a confirmation.

*Direction:* Bidirectional (Two-way).

*Relationship:* One-to-One.

*Blocking:* The client node usually waits until the server node responds.

*Use Case:* Asking "Is the order ready?" or "Reset the robot's odometer."

## 4. Actions: The Goal-Oriented Task
Actions are for long-running operations. They are a hybrid of topics and services, designed to report progress while a task is being completed.

### The Structure:

**Goal:** Request sent by the client (e.g., "Navigate to Room 302").

**Feedback:** Periodic updates sent by the server (e.g., "I am 50% there").

**Result:** Final confirmation (e.g., "Arrived at Room 302").

**Preemption:** Unlike services, actions can be canceled mid-execution.

#### Comparison Summary Table
| Feature | Topics | Services | Actions |
| --------- | ----------- | ------- | ------- |
| Communication | Async Broadcast | Sync Request/Response | Async Task with Feedback |
| Data Flow | Continuous | One-off | Progressive |
| Cancelable? | No | No | Yes |
| Example | LiDAR scan data | "What is your battery %?" | "Walk to the door" |

Practical Command Line Check
You can introspect these components on a live robot using the ROS 2 CLI:

`ros2 node list` (See running processes)

`ros2 topic echo /topic_name` (Peek at live data)

`ros2 service call /service_name <type> <args>` (Trigger a command)

`ros2 action send_goal /action_name <type> <args>` (Start a long task)