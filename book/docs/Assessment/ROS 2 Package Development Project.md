## Objective

This project assesses your ability to apply your knowledge of ROS 2 fundamentals by creating, building, and testing a simple ROS 2 package with a publisher and a subscriber node.

## Project Description

You will create a ROS 2 package named `my_ros2_project` that contains two Python nodes:

1.  A **publisher node** (`simple_publisher.py`) that publishes a custom string message to a topic.
2.  A **subscriber node** (`simple_subscriber.py`) that subscribes to the topic and prints the received message to the console.

## Requirements

### 1. ROS 2 Package Creation

-   Create a new ROS 2 package named `my_ros2_project` using the `ament_python` build type.
-   The package should have a dependency on `rclpy` and `std_msgs`.

### 2. Publisher Node (`simple_publisher.py`)

-   This node should publish a `std_msgs/String` message to a topic named `/my_topic` every second.
-   The message should contain the string "Hello, ROS 2! - `[your_name]`", where `[your_name]` is replaced with your actual name.
-   The node should print a confirmation message to the console each time it publishes a message.

### 3. Subscriber Node (`simple_subscriber.py`)

-   This node should subscribe to the `/my_topic` topic.
-   When it receives a message, it should print the message content to the console.

### 4. `setup.py` and `package.xml`

-   Correctly configure `package.xml` with the package name, version, description, maintainer information, license, and necessary dependencies (`rclpy`, `std_msgs`).
-   Correctly configure `setup.py` to define the entry points for your two nodes. This allows you to run them using `ros2 run`.

### 5. Building and Running the Package

-   You must be able to build your package successfully using `colcon build`.
-   You must be able to run your nodes using `ros2 run my_ros2_project simple_publisher` and `ros2 run my_ros2_project simple_subscriber`.
-   When both nodes are running, the subscriber's console should continuously display the messages sent by the publisher.

## Submission

-   A link to a Git repository containing your `my_ros2_project` ROS 2 package.
-   The repository should have a `README.md` file with clear instructions on how to build and run the project.

## Evaluation Criteria

-   **Correctness (40%):** Does the package build and run without errors? Do the nodes perform their specified functions correctly?
-   **Code Quality (30%):** Is the Python code well-structured, readable, and commented where necessary? Does it follow standard ROS 2 Python conventions?
-   **Configuration (20%):** Are `package.xml` and `setup.py` correctly configured? Are all dependencies declared?
-   **Documentation (10%):** Is the `README.md` file clear and comprehensive?

---

### Example Code Snippets (for guidance)

**Publisher Timer Callback:**
```python
def timer_callback(self):
    msg = String()
    msg.data = f'Hello, ROS 2! - [your_name]'
    self.publisher_.publish(msg)
    self.get_logger().info(f'Publishing: "{msg.data}"')
```

**Subscriber Callback:**
```python
def listener_callback(self, msg):
    self.get_logger().info(f'I heard: "{msg.data}"')
```

**`setup.py` entry_points:**
```python
entry_points={
    'console_scripts': [
        'simple_publisher = my_ros2_project.simple_publisher:main',
        'simple_subscriber = my_ros2_project.simple_subscriber:main',
    ],
},
```
Good luck!
