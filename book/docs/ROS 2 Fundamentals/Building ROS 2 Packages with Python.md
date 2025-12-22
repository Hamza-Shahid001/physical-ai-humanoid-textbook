---
side_bar position: 3.10
---

# Building ROS 2 Packages with Python
While C++ is favored for high-performance controls, Python is the primary choice for Physical AI developers due to its extensive machine learning libraries and ease of prototyping. This chapter details how to build and structure a ROS 2 package using the ament_python build system.

## 1. ROS 2 Package Structure (Python)
A standard Python package in ROS 2 uses `setuptools`. Unlike C++ packages which rely on `CMakeLists`.txt, Python packages are defined by a `setup.py` file.

### Critical Files and Folders:
`package.xml`: Metadata about the package (name, version, license, and dependencies).

`setup.py:` Instructions for how to install the Python modules and executable entry points.

`setup.cfg:` Configuration for setuptools specifying where the executables should be placed.

`resource/:` A marker file that identifies the directory as a ROS 2 package.

`<package_name>/:` The actual Python source code (must contain an `__init__.py`).

## 2. Creating the Package
To create a new package, navigate to the src folder of your workspace (ros2_ws/src) and run the ros2 pkg tool.

**Bash**

`ros2 pkg create --build-type ament_python --license Apache-2.0 <package_name>`
    
Pro Tip: Adding `--node-name my_node` to the command will automatically generate a boilerplate "Hello World" Python node to get you started faster.

3. Managing Dependencies in package.xml
Your code will likely depend on other ROS 2 packages like rclpy (the Python client library) or std_msgs. These must be declared in the package.xml so the build tool can find them.

**XML**

```xml
<build_depend>rclpy</build_depend>
```
```xml
<exec_depend>rclpy</exec_depend>
```

```xml
<exec_depend>std_msgs</exec_depend>`
```

| Tag Type | Purpose |
| --------- | ----------- |
| `<buildtool_depend>` | Tools needed to build the package (e.g., `ament_python`). |
| `<exec_depend>` | Libraries needed to run the package. |
| `<test_depend>` | Libraries needed only for unit testing (e.g., `pytest`). |


## 4. Defining Executables in `setup.py`
In `setup.py`, the `entry_points` field is where you register your Python scripts so they can be run using the `ros2 run` command.

```python
    entry_points={
        'console_scripts':[
            'talker = <package_name>.publisher_node:main',
            'listener = <package_name>.subscriber_node:main',
        ],
    },
```


This maps a command (e.g., `talker`) to a specific function (`main`) inside your Python file.

## 5. Building and Sourcing
ROS 2 packages must be built before they can be executed. Use the colcon build tool from the root of your workspace (ros2_ws).

### Build the package

**Bash**
```bash
colcon build --packages-select <package_name>`
```

Source the environment: (This tells your terminal where the new files are).

**Bash**
```bash
source install/setup.bash`
```

#### Run the node:

**Bash**
```bash
ros2 run <package_name> talker`
```

## 6. Best Practice: Symlink Install
When developing in Python, you often make small changes to your code. By default, colcon build copies your files to an install folder. To avoid rebuilding after every minor tweak, use:

**Bash**
```bash
colcon build --symlink-install`
```

This creates symbolic links back to your `src` folder, so changes to your `.py` files take effect immediately without a second build.