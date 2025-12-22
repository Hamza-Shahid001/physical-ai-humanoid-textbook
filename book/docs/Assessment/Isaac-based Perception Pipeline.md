# Isaac-based Perception Pipeline Assessment

## Objective

This assessment evaluates your understanding and practical skills in developing perception pipelines using the NVIDIA Isaac SDK. You will be tasked with designing, implementing, and testing a perception module for a simulated robotic scenario.

## Scenario

Consider a mobile robot operating in a warehouse environment. The robot needs to detect and identify various objects (e.g., boxes, pallets, shelves) and estimate their 3D poses to navigate and interact with them.

## Tasks

1.  **Design (20 points)**:
    *   Propose a high-level architecture for an Isaac-based perception pipeline that can fulfill the scenario requirements.
    *   Identify key Isaac SDK components (e.g., GEMS, TensorRT, cuDNN, VisionWorks) that would be utilized.
    *   Justify your choice of components and their roles in the pipeline.

2.  **Implementation (40 points)**:
    *   Using Isaac Sim (or a similar simulation environment if Isaac Sim is not available), set up a basic scene with relevant objects.
    *   Implement a perception graph using Isaac SDK that performs object detection and 3D pose estimation. You can use pre-trained models or describe how you would train a custom model.
    *   Integrate the perception output into a visualization tool (e.g., Isaac Sight).

3.  **Testing and Evaluation (30 points)**:
    *   Describe a methodology to test the accuracy and robustness of your perception pipeline.
    *   Analyze potential failure modes and propose mitigation strategies.
    *   Present quantitative and qualitative results of your pipeline's performance.

4.  **Documentation (10 points)**:
    *   Provide clear and concise documentation for your pipeline, including setup instructions, usage examples, and a brief explanation of the code structure.

## Deliverables

*   A written report detailing your design, implementation, testing, and documentation.
*   Source code for your Isaac SDK perception graph.
*   Configuration files for your simulation environment.

## Submission Guidelines

*   The report should be in PDF format.
*   The code should be submitted as a compressed archive (e.g., .zip, .tar.gz).
*   Ensure your submission is self-contained and reproducible.

## Grading Rubric

| Criteria                        | Excellent (5) | Good (4)      | Fair (3)       | Poor (2)        |
| :------------------------------ | :------------ | :------------ | :------------- | :-------------- |
| Design Architecture             | Clear, well-justified | Logical, mostly justified | Basic, some justification | Unclear, no justification |
| Component Utilization           | Optimal, efficient | Appropriate   | Some relevant | Irrelevant      |
| Implementation Completeness     | Fully functional | Mostly functional | Partial        | Minimal         |
| Object Detection & Pose Est.    | High accuracy, robust | Good accuracy, some robustness | Moderate accuracy | Low accuracy    |
| Testing Methodology             | Comprehensive | Adequate      | Basic          | Incomplete      |
| Failure Analysis & Mitigation   | Detailed, practical | Identified, proposed | Limited        | None            |
| Documentation Clarity & Comp.   | Excellent     | Good          | Fair           | Poor            |
