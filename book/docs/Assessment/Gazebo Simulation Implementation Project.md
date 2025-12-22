## Objective

This project assesses your ability to create and manipulate a robot model within the Gazebo simulation environment, specifically focusing on URDF/SDF definition, sensor integration, and basic physics simulation.

## Project Description

You will create a custom robot model and integrate it into Gazebo. The robot can be a simple wheeled robot, a robotic arm with a few joints, or a more complex humanoid torso.

## Requirements

### 1. Robot Model Definition

-   Create a URDF (Unified Robot Description Format) or SDF (Simulation Description Format) file for your robot.
-   The robot model must include at least:
    -   Three `link` elements.
    -   Two `joint` elements connecting these links.
    -   Visual elements (e.g., `<geometry><box>`, `<geometry><cylinder>`) for each link.
    -   Collision elements for each link.
    -   Inertial properties for each link.

### 2. Sensor Integration

-   Integrate at least one simulated sensor into your robot model. Examples include:
    -   **Lidar:** `<sensor name="laser_sensor" type="ray">`
    -   **Camera:** `<sensor name="camera" type="camera">`
    -   **IMU:** `<sensor name="imu_sensor" type="imu">`
-   Configure the sensor to publish data to a ROS 2 topic. (This requires a Gazebo ROS 2 plugin, e.g., `libgazebo_ros_laser.so`, `libgazebo_ros_camera.so`, `libgazebo_ros_imu_sensor.so`).

### 3. Gazebo World File

-   Create a `.world` file that loads your robot model.
-   The world should include some basic static objects (e.g., walls, a table, a cylinder) for the robot to interact with or sense.

### 4. Basic Physics and Control (Optional but Recommended for extra credit)

-   (Optional) Implement a simple controller for one of your robot's joints using a `ros2_control` hardware interface.
-   (Optional) Apply a force or torque to one of your robot's links using ROS 2 services or topics.

### 5. Launch File

-   Create a ROS 2 launch file that:
    -   Starts Gazebo with your custom `.world` file.
    -   Spawns your robot model into the world.
    -   (If implemented) Starts your `ros2_control` nodes and controllers.

### 6. Building and Running

-   Your project must be a ROS 2 package and build successfully using `colcon build`.
-   You must be able to launch your simulation using `ros2 launch your_package_name your_launch_file.launch.py`.
-   You should be able to visualize sensor data using tools like `rviz2` (for Lidar/Camera) or `ros2 topic echo` (for IMU).

## Submission

-   A link to a Git repository containing your ROS 2 package.
-   The repository should have a `README.md` file with:
    -   Clear instructions on how to build and launch the simulation.
    -   A brief description of your robot model and its intended purpose.
    -   Details about the integrated sensor(s) and how to visualize their data.

## Evaluation Criteria

-   **URDF/SDF Definition (30%):** Correctness and completeness of the robot model, including visual, collision, and inertial properties.
-   **Sensor Integration (25%):** Proper setup and functionality of the simulated sensor(s), publishing data to ROS 2 topics.
-   **Gazebo World & Launch File (20%):** Correct loading of robot and world, proper use of ROS 2 launch system.
-   **Functionality & Simulation (15%):** Does the robot appear and behave as expected in Gazebo? Are sensor data plausible?
-   **Documentation (10%):** Clarity and completeness of the `README.md`.
-   **Extra Credit (Up to 10%):** Successful implementation of basic control or force application.

---
Good luck!
