---
side_bar position: 5.2
---

# URDF and SDF Robot Description Formats

## 1. Introduction to Robot Description Formats

To simulate a robot, you first need a comprehensive model that describes its physical properties. This includes its shape, how its parts move, what sensors it has, and its dynamic characteristics. In the world of robotics, particularly within the ROS and Gazebo ecosystems, two formats are dominant: the **Unified Robot Description Format (URDF)** and the **Simulation Description Format (SDF)**.

Understanding these formats is fundamental to creating, simulating, and controlling robots in a virtual environment. This chapter explores both, detailing their structure, use cases, and key differences.

---

## 2. Unified Robot Description Format (URDF)

URDF is an XML-based format used by ROS to describe all elements of a robot. Its primary strength lies in defining the kinematic and visual properties of a single robot. It represents the robot as a tree of **links** (rigid parts) connected by **joints**.

### Key Concepts in URDF

- **`<robot>`**: The root element of any URDF file. It encapsulates the entire robot model.
- **`<link>`**: Represents a rigid body or part of the robot. Each link has physical properties like mass and inertia, as well as visual and collision geometries.
  - **`<visual>`**: Defines the visual appearance of the link (e.g., color, mesh). This is what you *see* in a simulation.
  - **`<collision>`**: Defines the collision geometry of the link. This is what the physics engine *uses* for contact modeling. It is often a simpler shape than the visual mesh to save computation.
  - **`<inertial>`**: Defines the dynamic properties of the link, including its mass and rotational inertia matrix.
- **`<joint>`**: Connects two links and defines their relative motion. Key attributes include:
  - **`type`**: The type of joint, such as:
    - `revolute`: A hinge joint that rotates around a single axis (e.g., an elbow).
    - `continuous`: A revolute joint without angle limits.
    - `prismatic`: A sliding joint that moves along an axis.
    - `fixed`: A rigid connection between two links.
    - `floating`: Allows motion in all 6 degrees of freedom.
    - `planar`: Allows motion in a 2D plane.
  - **`<parent>`** and **`<child>`**: Defines the two links the joint connects.
  - **`<origin>`**: Specifies the transform (position and orientation) of the joint relative to the parent link's origin.
  - **`<axis>`**: The axis of rotation or translation for revolute and prismatic joints.
  - **`<limit>`**: Specifies the joint's motion limits (e.g., upper and lower angles for a revolute joint).

### Example: A Simple Two-Link Arm in URDF

```xml
<robot name="simple_arm">
  <!-- Base Link -->
  <link name="base_link">
    <visual>
      <geometry>
        <cylinder length="0.1" radius="0.2"/>
      </geometry>
    </visual>
    <collision>
      <geometry>
        <cylinder length="0.1" radius="0.2"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="1"/>
      <inertia ixx="0.1" ixy="0" ixz="0" iyy="0.1" iyz="0" izz="0.1"/>
    </inertial>
  </link>

  <!-- Arm Link -->
  <link name="arm_link">
    <visual>
      <geometry>
        <box size="0.5 0.1 0.1"/>
      </geometry>
    </visual>
    <collision>
       <geometry>
        <box size="0.5 0.1 0.1"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="0.5"/>
      <inertia ixx="0.01" ixy="0" ixz="0" iyy="0.01" iyz="0" izz="0.01"/>
    </inertial>
  </link>

  <!-- Joint connecting Base to Arm -->
  <joint name="base_to_arm_joint" type="revolute">
    <parent link="base_link"/>
    <child link="arm_link"/>
    <origin xyz="0 0 0.05" rpy="0 0 0"/>
    <axis xyz="0 1 0"/>
    <limit lower="-1.57" upper="1.57" effort="10" velocity="1"/>
  </joint>
</robot>
```

### Limitations of URDF

- **Single Robot Only**: URDF cannot describe a full environment with multiple robots, lights, or static objects.
- **Tree Structure**: It is strictly a tree, meaning it cannot represent parallel kinematics (closed loops).
- **Limited Dynamics**: It lacks tags for friction, damping, and other complex physical properties needed for high-fidelity simulation.
- **No Sensor Support**: URDF has no native tags for describing sensors like cameras, IMUs, or LiDAR. These are typically added using extensions like Gazebo's `<sensor>` tags within a URDF.

---

## 3. Simulation Description Format (SDF)

SDF is the native format for the **Gazebo simulator**. It is also an XML format but is far more comprehensive than URDF. It is designed to describe everything about a simulation: robots, lights, physics, and even entire worlds.

### Key Concepts in SDF

SDF can describe everything URDF can and much more.

- **`<sdf>`**: The root element of an SDF file.
- **`<world>`**: Defines a complete simulation environment, including physics properties, lighting, and all the models within it.
- **`<model>`**: Represents any object in the world, which can be a robot, a piece of furniture, or a building. A model is a collection of links, joints, and plugins.
- **`<link>`** and **`<joint>`**: Similar to URDF but with more advanced options for dynamics (e.g., friction, damping).
- **`<sensor>`**: A first-class element for defining sensors like cameras, LiDAR, IMUs, and contact sensors. SDF allows detailed specification of sensor properties, noise models, and update rates.
- **`<plugin>`**: Allows you to load custom C++ code to control a model, sensor, or the world itself. This is how you create complex behaviors, custom physics, and interfaces to ROS.
- **`<light>`**: Defines light sources in the world.
- **`<physics>`**: Allows you to configure the physics engine (e.g., gravity, solver type).

### Example: The Same Arm in SDF

```xml
<sdf version="1.7">
  <model name="simple_arm">
    <link name="base_link">
      <inertial>
        <mass>1.0</mass>
        <inertia>
          <ixx>0.1</ixx> <ixy>0.0</ixy> <ixz>0.0</ixz>
          <iyy>0.1</iyy> <iyz>0.0</iyz>
          <izz>0.1</izz>
        </inertia>
      </inertial>
      <visual name="visual">
        <geometry><cylinder><radius>0.2</radius><length>0.1</length></cylinder></geometry>
      </visual>
      <collision name="collision">
        <geometry><cylinder><radius>0.2</radius><length>0.1</length></cylinder></geometry>
      </collision>
    </link>

    <link name="arm_link">
      <pose>0 0 0.05 0 0 0</pose>
      <inertial>
        <mass>0.5</mass>
        <inertia>
          <ixx>0.01</ixx> <ixy>0.0</ixy> <ixz>0.0</ixz>
          <iyy>0.01</iyy> <iyz>0.0</iyz>
          <izz>0.01</izz>
        </inertia>
      </inertial>
      <visual name="visual">
        <geometry><box><size>0.5 0.1 0.1</size></box></geometry>
      </visual>
      <collision name="collision">
        <geometry><box><size>0.5 0.1 0.1</size></box></geometry>
      </collision>
    </link>

    <joint name="base_to_arm_joint" type="revolute">
      <parent>base_link</parent>
      <child>arm_link</child>
      <axis>
        <xyz>0 1 0</xyz>
        <limit>
          <lower>-1.57</lower>
          <upper>1.57</upper>
        </limit>
      </axis>
    </joint>
  </model>
</sdf>
```
Notice the `<pose>` tag inside the child link, which is a common way to define offsets in SDF.

---

## 4. Key Differences: URDF vs. SDF

| Feature                  | URDF                                    | SDF                                                     |
| ------------------------ | --------------------------------------- | ------------------------------------------------------- |
| **Scope**                | A single robot's description.           | Entire simulation worlds (robots, lights, physics).     |
| **Kinematic Loops**      | Not supported (strict tree structure).  | Supported (can model parallel linkages).                |
| **Sensors**              | Not natively supported.                 | First-class support for cameras, LiDAR, IMUs, etc.      |
| **Plugins**              | Not natively supported.                 | First-class support for custom C++ plugins.             |
| **Dynamics**             | Basic (mass, inertia).                  | Advanced (friction, damping, restitution).              |
| **Primary Ecosystem**    | ROS                                     | Gazebo Simulator                                        |
| **World Description**    | No                                      | Yes, via the `<world>` tag.                             |

## 5. When to Use Which?

- **Use URDF when**:
  - You are primarily working within the ROS ecosystem.
  - Your main goal is visualization (e.g., in RViz) or kinematic analysis.
  - You need a format that is easily parsed by ROS tools like `robot_state_publisher` and MoveIt.
  
- **Use SDF when**:
  - You are building a simulation in Gazebo.
  - You need to describe a full environment with multiple objects.
  - You need to model sensors, complex physics, or add custom behaviors via plugins.
  - You need to model closed kinematic chains.

### The Hybrid Approach

In practice, a hybrid approach is very common. You create a base URDF file for your robot, which is compatible with ROS tools. Then, you use **Xacro (XML Macros)** to programmatically generate a more complex URDF that includes Gazebo-specific SDF blocks.

For example, you can embed a `<gazebo>` block inside a URDF file to add a sensor or a plugin. When Gazebo parses this file, it will correctly interpret the SDF snippet.

```xml
<!-- In a URDF file -->
<link name="camera_link">
  ...
</link>

<joint name="camera_joint" type="fixed">
  ...
</joint>

<gazebo reference="camera_link">
  <sensor type="camera" name="my_camera">
    <update_rate>30.0</update_rate>
    <camera>
      ...
    </camera>
    <plugin name="camera_controller" filename="libgazebo_ros_camera.so">
      ...
    </plugin>
  </sensor>
</gazebo>
```

## 6. Converting Between Formats

Gazebo provides a command-line tool to convert a URDF file into an SDF file:

```bash
gz sdf -p my_robot.urdf > my_robot.sdf
```
This conversion is one-way and often requires manual adjustments, especially if the original URDF contained Gazebo-specific extensions. There is no direct, reliable tool for converting a complex SDF world back into a URDF.

## 7. Conclusion

Both URDF and SDF are essential tools for modern robotics development. URDF provides a universal, ROS-centric way to describe a robot's structure, making it perfect for visualization and motion planning. SDF, on the other hand, offers the power and detail required to build rich, dynamic simulation environments in Gazebo. 

As a robotics developer, you will frequently work with both, often using URDF as a base and extending it with SDF blocks for simulation, mastering the interplay between these two formats is a key skill for success.
