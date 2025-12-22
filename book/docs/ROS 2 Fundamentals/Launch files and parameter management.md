---
side_bar position: 3.11
---

# Launch Files and Parameter Management in ROS 2

## Introduction to Launch Files

In ROS 2, launch files are a powerful way to start and configure multiple nodes at once. Instead of manually running each node in a separate terminal, you can define all the nodes and their configurations in a single Python script. This makes your application more organized, repeatable, and easier to manage.

### Why Use Launch Files?

- **Automation:** Start multiple nodes with a single command.
- **Configuration:** Set parameters for your nodes at launch time.
- **Organization:** Keep your system's startup configuration in one place.
- **Flexibility:** Use Python to create complex launch logic, like conditionally starting nodes.

### A Simple Launch File

ROS 2 launch files are Python scripts. Here's a basic example of a launch file that starts a single node:

```python
# my_package/launch/my_launch_file.py

from launch import LaunchDescription
from launch_ros.actions import Node

def generate_launch_description():
    return LaunchDescription([
        Node(
            package='my_package',
            executable='my_node',
            name='my_node_name'
        )
    ])
```

To run this launch file, you would use the `ros2 launch` command:

```bash
ros2 launch my_package my_launch_file.py
```

## Parameter Management

Parameters are a way to configure your nodes without recompiling your code. They are values that can be changed at runtime, allowing you to modify the behavior of your nodes easily. ROS 2 provides a sophisticated parameter system.

### Declaring Parameters in a Python Node

To use a parameter in your node, you first need to declare it.

```python
# my_package/my_package/my_node.py

import rclpy
from rclpy.node import Node

class MyNode(Node):
    def __init__(self):
        super().__init__('my_node_name')
        self.declare_parameter('my_parameter', 'default_value')
        my_param = self.get_parameter('my_parameter').get_parameter_value().string_value
        self.get_logger().info(f'My parameter is: {my_param}')

def main(args=None):
    rclpy.init(args=args)
    node = MyNode()
    rclpy.spin(node)
    node.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

### Setting Parameters from a Launch File

You can set the value of a parameter directly from your launch file.

```python
# my_package/launch/my_launch_file.py

from launch import LaunchDescription
from launch_ros.actions import Node

def generate_launch_description():
    return LaunchDescription([
        Node(
            package='my_package',
            executable='my_node',
            name='my_node_name',
            parameters=[{'my_parameter': 'new_value_from_launch'}]
        )
    ])
```

### Using YAML for Parameters

For more complex applications with many parameters, it's convenient to store them in a YAML file.

```yaml
# my_package/config/my_params.yaml

my_node_name:
  ros__parameters:
    my_parameter: "value_from_yaml"
```

You can then load this YAML file in your launch file.

```python
# my_package/launch/my_launch_file.py

import os
from ament_index_python.packages import get_package_share_directory
from launch import LaunchDescription
from launch_ros.actions import Node

def generate_launch_description():
    config = os.path.join(
        get_package_share_directory('my_package'),
        'config',
        'my_params.yaml'
        )

    return LaunchDescription([
        Node(
            package='my_package',
            executable='my_node',
            name='my_node_name',
            parameters=[config]
        )
    ])
```

## Conclusion

Launch files and parameters are fundamental tools in ROS 2 for building complex and configurable robotics applications. By using them effectively, you can create systems that are easier to run, manage, and adapt to different scenarios.
