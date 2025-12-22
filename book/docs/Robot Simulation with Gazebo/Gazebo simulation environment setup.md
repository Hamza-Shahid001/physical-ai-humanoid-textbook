---
side_bar position: 5.1
---


# Gazebo Simulation Environment Setup

This chapter will guide you through setting up your development environment for Gazebo simulations with ROS 2. A properly configured environment is crucial for a smooth development experience.

## Prerequisites

Before you begin, ensure you have the following:

-   **Ubuntu Linux:** Gazebo and ROS 2 are primarily developed and supported on Ubuntu. This guide assumes you are using a recent LTS (Long Term Support) version of Ubuntu (e.g., Ubuntu 20.04 Focal Fossa for ROS 2 Foxy/Humble, or Ubuntu 22.04 Jammy Jellyfish for ROS 2 Humble/Iron/Jazzy).
-   **ROS 2 Installation:** You must have a working installation of ROS 2. If you haven't installed ROS 2 yet, please refer to the official ROS 2 documentation for your chosen distribution (e.g., Humble, Iron, Jazzy). It's recommended to install the "Desktop" or "Desktop Full" version, which includes Gazebo by default for most distributions.

    For example, for ROS 2 Humble:
    ```bash
    # Install ROS 2 Humble Desktop (if not already installed)
    sudo apt update
    sudo apt install ros-humble-desktop
    ```

## Installing Gazebo and ROS 2 Gazebo Packages

While some ROS 2 desktop installations include Gazebo, it's good practice to ensure all necessary Gazebo-related ROS 2 packages are installed. Gazebo has different versions (e.g., Gazebo Classic, Gazebo Sim). ROS 2 typically integrates with specific Gazebo versions. For recent ROS 2 distributions like Humble, Gazebo Sim (formerly Ignition Gazebo) is the default.

To ensure you have the necessary ROS 2 packages for Gazebo:

```bash
sudo apt update
sudo apt install ros-<ros2-distro>-gazebo-ros-pkgs ros-<ros2-distro>-gazebo-dev
```
Replace `<ros2-distro>` with your ROS 2 distribution name (e.g., `humble`, `iron`, `jazzy`).

This command installs `gazebo_ros_pkgs` (the interface between ROS 2 and Gazebo) and `gazebo_dev` (development files for Gazebo).

### Verifying the Installation

To verify your Gazebo installation, you can try launching an empty Gazebo world:

```bash
# For Gazebo Sim (e.g., with ROS 2 Humble)
gazebo

# Alternatively, you might use:
ros2 launch gazebo_ros gazebo.launch.py
```
If Gazebo launches successfully and you see an empty world, your installation is likely correct.

## Setting Up a ROS 2 Workspace for Gazebo Projects

Just like any other ROS 2 project, you'll want to work within a colcon workspace.

1.  **Create a new workspace directory:**
    ```bash
    mkdir -p ~/ros2_ws/src
    cd ~/ros2_ws/src
    ```

2.  **Initialize the workspace:**
    ```bash
    colcon build --symlink-install
    ```
    (This command might initially do nothing if `src` is empty, but it sets up the workspace structure.)

3.  **Source your ROS 2 environment and workspace:**
    Add these lines to your `~/.bashrc` (or equivalent shell configuration file) to automatically source them when you open a new terminal:
    ```bash
    source /opt/ros/<ros2-distro>/setup.bash
    source ~/ros2_ws/install/setup.bash
    ```
    Remember to run `source ~/.bashrc` in any *existing* terminals after editing.

Your environment is now ready for developing ROS 2 packages that interact with Gazebo. In subsequent chapters, we will create robot models, build worlds, and integrate them into your ROS 2 applications.
