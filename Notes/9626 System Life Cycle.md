Table of contents

---

| Component                                 | Representation                      |
| ----------------------------------------- | ----------------------------------- |
| `definition-box`                          | #definition                         |
| `standard-table pros_cons-table`          | #adv-dis                            |
| `standard table term-table`               | #applications<br>#methods<br>#terms |
| `simple table`                            | #simple<br>#list                    |
| `standard-table multiple_pros_cons-table` | #adv-dis-many                       |
| `two-grid-col`                            | #two-grid                           |
| `process-steps`                           | #process                            |
| `standard-table comparison-table`         | #comparison                         |
| `section`                                 | #new-section                        |
| `section heading (h2)`                    | #section-heading                    |
| `h3`                                      | #h3                                 |
| `picture-container`                       | #picture                            |

# Stages of System Life Cycle


#new-section
## Stage 1: Analysis #section-heading

#definition
Analysis : process of researching a given situation and finding out requirements.


### Methods of Gathering Data #h3

1. Questionnaires #simple

- Have multiple/choice options or text space
- information is required from a large number of users
- Data from (online questionnaires) can be immediately analyzed by computing.
- **less expensive** than other forms
- (Online) further questions can be customized based on responses to previous questions
  _Disadvantages_ #adv-dis
- Can be anonymous : hence cannot follow-up with applicants
- Returned incomplete or with missing data
- If anonymous, people can be dishonest or bias
- Questions cannot be customized for people
- Cannot read body language, visual cues of people
- People with physical disability may not be able to answer
- No proof if person received help when answering, affects quality of answer.
- Inefficient for a **small sample size**

2. Interviews #simple

- A direct conversation between the interviewee and the interviewer
- Can be structured (list of questions) or unstructured
- Can include objective questions (yes / no) or descriptive
  _Advantages_ #adv-dis
- ask follow-up-questions
- deal with complex topics requiring heavy discussion
- Easier for people not having time to complete questionaries
- Easier for people with physical disabilities
- interviewee can elaborate on answers, minimal misunderstanding.
  _Disadvantages_ #adv-dis
- Not suitable for **large sample size**
- Time-consuming
- Require Space to set up
- Require availability of both at required time.
- Quality of data depends on skill of interviewer
- Information needs to be transcribed to a format used for analysis by computer applications.

3. Observation 

- Information gathered by observing employee's
- Understanding working of system by watching people work on it.
- Can be done using camera's or physically being there.
  _Advantages_
- First-hand experience of how current system works
- quick understanding
- Can measure time taken by employee's to complete tasks
- Show's problems not fully documented.
  _Disadvantages_
- Under pressure of someone, employee's might make more mistakes or hide mistakes
- Observers can hinder employee's work
- Time-consuming for Observers

4. Document analysis

- Understand how data moves through a system
- The type of data can be understood at every step
- Data not present in documents is missed


### Specifications #h3
#terms
1. User Requirements specification
   - Details about what the new system will do.
   - A agreement between the client and developer
     - Client cannot demand additional features not listed in the specification
     - developer cannot claim to have finished without completing the system
   - Used in the systems specification
   - Used for the final evaluation of system
   - Decides where does the system fit in client's business.
   - Specifies how it solves problems in current system
2. System Specification
   - Details of the **functionality and behavior** of the system.
   - Data to be used by system
   - Used by Developers when building system
   - Technical terms defined
   - Overview of the system
   - Hardware and software requirements are specified
   - Details of features and functions to be included
   - Security, Authentication and User Interface
3. Design specification
   - How a system works , looks and user interacts with it.
   - Used by developers
   - Ensures the final product runs in the **clients computer environment**
   - Data-flow diagrams and system flowcharts created (flows flow of control at each stage of system)

#new-section
## Stage 2: Design #section-heading
Work in progress

#new-section
## Stage 3: Development & Testing #section-heading

Development : software developers begin writing the code for the project, and building the system components
Testing : Run as software is developed, to ensure the system works in various scenario's without errors and meets the requirements listed

### Test Plan #h3

 #simple

- Developers **know** what is to be tested
- Tests whether the code works without errors
- **Ensures** the system being developed meets **the user requirements.**
- Allows others to keep track of the development progress.
- Carries a **set of instructions** on how tests to be conducted
- Set the **success criteria** for testing.
- Documents the **results** of the tests, can be used to make changes to system.
- Induce a final report after the testing.
- The **resources** required for testing are specified (hardware and software requirements)
- Test Plans include the **test strategy**

[test-plan image beside this] #picture
### Test Data #h3

 #simple

- Data used when carrying out tests on system.
- Confirms if system works as expected with results 
- Represents the **expected data** of system in real scenario's.
*Types of Test Data* #simple
1. Invalid Data : Data not accepted by the system
2. Normal Data : accepted and can be processed by the system
3. Abnormal Data : rejected by system
4. Extreme Data : at boundry of system limits. 
5. Blank / no data 
- *types of data* are used to test how system deals with it. 

### Alpha and Beta Testing #h3

#comparison

| Alpha                                                    | Beta                                                                               |
| -------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Carried out by employee's of a company developing system | Carried out by clients using the system                                            |
| At developers location                                   | At clients location                                                                |
| Does not check for security and reliability              | Security and reliability are checked                                               |
| Can take a long time (in development stage)              | Shorter time duration                                                              |
| System Errors are immediately fixed by developers        | Reported to developers, who fix errors when **new versions** are released          |
| Carried out before beta testing                          | Based on real-world scenario                                                       |
| Cannot test full functionality of system                 | Testing Ends when full functionality of system is tested by users (without errors) |
| Requires a **special testing environment**               | Does not require                                                                   |
|                                                          |                                                                                    |

### White Box and Black Box testing #h3 

#comparison

| White Box                                                   | Black Box                                                                                         |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Internal working of system is known to the user             | Internal working of system is **not** known to the user                                           |
| Carried out by developers                                   | Not developers                                                                                    |
| **Low-level** testing : code functionality , logic branches | **High-level** testing : how system works at surface level.                                       |
| Programming knowledge is required                           | Not required                                                                                      |
| System design details access needed                         | System requirements specification access needed. <br>(explains what inputs lead to which outputs) |

*Advantages and disadvantages* #adv-dis

| White Box                                                       | Black Box                                            |
| --------------------------------------------------------------- | ---------------------------------------------------- |
| code is tested in-depth before being released (no errors)       | Can miss error's or bugs in system                   |
| Can be Automated , tests run quick to check for bugs and errors | Not automated, system is manually tested by the user |
| Immediately fix errors as found                                 | Have to be reported to developers                    |
| Fix code and make it more efficient                             | Does not touch system code.                          |
| Costly : skilled programmers required                           | not developers. Are users who would use the system.  |
| Does not find missing features                                  |                                                      |
|                                                                 |                                                      |
|                                                                 |                                                      |
#new-section
## Stage 4: Implementation #section-heading 
- system deployed in it's working environment 
- the new system replaces the existing (old) system.

*Methods Of implementation* #h3

1. Parallel running
	- both systems run together until the new system has no errors. 
	
	 *Advantages* #adv-dis
	 - allows to compare both systems working
	 - If new system fails , less impact
	 - Old system can still be used 
	 - employee's get adjusted to new system over time 
	 - employee's trained on new system, while they are still familiar with old - not too much change. 
	 
	 *Disadvantages* #adv-dis
	 - More expensive to run both systems together
	 - **more effort** to enter accurate information in both systems 
	 - difficult to maintain both together , more time consuming
	 - New hardware is need as new system takes up space. 
	 - Increase employee work
	 
2. Direct changeover
	- the old system is completely replaced by new. 
	
	*Advantages* #adv-dis
	- new system is fully available 
	- must have been tested well 
	- installation takes less time 
	
	*Disadvantages* #adv-dis
	- cannot go back to old system
	- bugs need to be immediately sorted 
	- if system fails, large impact on business
	- harder for employee's to adjust quickly
	
3. Pilot implementation 
	- old system in one part of the company is replaced with new. 
	- By parts , the new system is implemented.
	- implementation in 2nd branch , if 1st is successful 
	*Advantages* #adv-dis
	- A specific branch tests new features.
	- In failure, less impact 
	- Gain feedback from small group and fix errors
	- easier to train fewer employee's 
	- can experiment and refine system faster 
	*Disadvantages* #adv-dis
	- Complications between communicating with other business sectors , due to different in system 
	- No backup for sector testing new system. 
	- Longer to change completely. 
4. Phased implementation
	- parts of the current system itself is replaced with the new system parts. 
	- Over period of time, more parts replaced until the entire existing (current) system is changed to new. 
	*Advantages * #adv-dis
	- Employee's only deal with one system 
	- Gradually used to new system , by training. 
	- If new parts fail, older parts can be brought back
	*Disadvantage*
	- long time to implement
	- new system parts may not be compatible with other existing old system parts. 



#new-section
## Stage 5: Documentation #section-heading 

describes how a system is created and how to use it. 

*Types of Documentation* #terms

1. Requirements Documentation
	- describes how a new system should function and carry out its purpose
	- shows stakeholders how new system will look and function
	- **specific commands** used by the system , and its actions
	- security features and reliability. 
	- Instructs developers on what to build.

2. Design Documentation 
	- design specifications of system (looks)
	- intended users , product features
	- designs agreed by stakeholders 
	- project deadlines

3. User Documentation
	- provides information to users about the systems features and how to use the system 
	- instructions on installing the system 
	- tips on system shortcuts 
	- explanation of errors , and solutions to potential problems 
	- contains the **purpose of new system**
	- lists the operating system , software required by the new system.
	- the environmental conditions for new system 
	- **troubleshooting guide** : how to deal with errors
	- FAQ section. (frequently asked questions)
	- Online documentation can include videos and audio's , along with Q&A section.
	- Reduces the need for users to be trained on features. 
	- time-consuming and requires skill to create the documentation. 

4. Technical Documentation 
	- explains parts of system, for future reference for those working on the system. 
	- explains working of system, functionality , code , logic structure, internal pathways, maintenance guides. 
	- uses documents from analysis and design phase to explain intended purpose of system. 
	- includes **system flowcharts** and **data flow diagrams**
	- Specified **programming languages** used to develop the system, and database structures. 
	- Software and hardware along with input and output devices. 
	- If a database management system , describe the relationships , tables , storage , fields , conditions. 
	- contains **test plans**
	*Advantages*
	- ways to solve technical issues , users can use as guide - reduce in calls to company for assistance
	- system disclaimer, against damage done to system
	- List of compatible devices or software with system 
	- safety and security warnings 


#new-section
## Stage 6: Evaluation #section-heading 

determines whether the system has met its intended purpose, set by the user and developers. 

*Evaluating a New system*
- compare against: 
  1. design specification
  2. system specification 
  created at the start. 
- Check if new system meets success criteria set. 
- check if system follows the current regulations 
- Determine if new system runs efficiently and saves time and resources 
- Determine if the new system is easy to use by users 
- Feedback is gathered from users using questionnaires , interviews. 
- compare with requirements specification to ensure all requirements have been met 
- safety of system is checked and compared against previous system. Cyberattacks 
- any errors and limitations of the new system are found, and the system life cycle again begins to fix these. 



## Maintenance #h3
#simple
- ensure system functions smoothly throughout lifespan
- replace or update components that are defective
- details who will carry out the maintenance checks 
#terms
1. Perfective Maintenance 
	- Improving performance, new features
	- Done due to feedback from users or changes in technology. 

2. Corrective Maintenance
	- finding problems and errors , in order to restore the system to its working condition.
	  -> data corruption
	  -> design flaws 
	  -> hardware failure

3. Adaptive Maintenance  
	- Changes in system due to changes in environment 
	  -> operating system
	  -> new hardware
	  -> Third party services
	  -> storage methods

4. Preventive Maintenance
	- **planned** maintenance to fix issues with the system before the issue grows and results in a system failure. 



#new-section
## Methods of Software Development  #section-heading

methods used in the development stage to produce software. 
#terms
1. Agile 
	- Breaking down project into **smaller stages** to complete. 
	- **Iterating over** tasks constantly to reduce errors and bugs. 
	- **Flexibility** : can respond to changes requested by clients 
	- Fix's system issues and deliver software **within a short period of time**.
	- **Collaboration** between developers to complete parts of system. 
	- **System documentation** is generated as it's being built 
	- Designers , testers , dev's work closely together. 
	- A team has a **customer representee** for ensuring the system is in accordance with client needs, and also updates the client on progress (also known as "product owner")
	- Several iterations are required before system is ready. 

2. Iterative 
	- Constantly focuses on **planned re-working** parts of system to improve them.
	- Develop a feature and ask for client feedback -> **re-work** feature
	- [Compared to Agile] longer framework and process, due to constant changes being made
	- [Compared to Agile] less user involvement (no client representee in team) during development.
	- Each iteration provides a **working model** of system, however the system may not be complete. 

3. Incremental 
	- Developing the system in multiple stages.
	- After each stage, a **working-model** (of system) is provided for client to test.
	- Shows the system **functionality** to client
	- Client can request for changes
	- **High-priority features** can be developed for client first. 
	- Stages of system development run **parallel** to each other. 

4. Rapid Application Development (RAD)
	- developing systems in a short period of time using **prototyping**
	- Focuses on development, less time spent on design & planning of system.
	- Works with client closely to implement changes.
	- Has strict deadlines 
	- **Reuses existing system components**

5. Waterfall Method
	- **A sequential method** : the project is divided into stages. Each stage must be completed before moving to the next stage. 
	*Stages of Waterfall*
		- 1. Requirement : defining the user needs and purpose of system, gets user data.
		- 2. Design : The systems user interface and structure
		- 3. Implementation : developing parts of the system
		- 4. Verification : Ensuring each feature meets user needs before moving ahead. 
		- 5. Maintenance : Keeping the system running smoothly and fixing errors that show up, updating system. 
	- Relies on having the system requirements being well defined. 
	- Previous completed stages can be changed due to user feedback


### Advantages and Disadvantages of Software Development Methods #h3 
#adv-dis-many 

| **Method**                              | **Advantages**                                                                                                                                                                      | **Disadvantages**                                                                                                                                                                                                |
| --------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Agile**                               | • Modifications during the development process can be easily accommodated.<br><br> <br> <br><br>• Working closely with users ensures the system meets their needs.                  | • Significant user involvement can lead to many requirement changes, slowing down the project.<br><br> <br> <br><br>• Can be challenging to predict project timescales.                                          |
| **Iterative**                           | • Enables regular feedback, with changes included in each iteration.<br><br> <br> <br><br>• Software quality improves during each iteration.                                        | • Multiple iterations can be challenging to manage and may take an extended period of time.<br><br> <br> <br><br>• Significant requirement changes can be difficult to implement once an iteration is completed. |
| **Incremental**                         | • Users can benefit from the system before it is fully implemented.<br><br> <br> <br><br>• High-priority features can be examined first so they are available as soon as possible.  | • Requires thorough planning to manage the order in which features are implemented.<br><br> <br> <br><br>• Each increment must be developed so it integrates with parts produced later.                          |
| **Rapid application development (RAD)** | • Focus on prototyping leads to rapid software delivery.<br><br> <br> <br><br>• Close collaboration with the user ensures the system meets their needs.                             | • Requirements must be carefully examined to ensure they can be successfully implemented.<br><br> <br> <br><br>• Limited documentation is produced, making maintenance challenging.                              |
| **Waterfall**                           | • Structure is clearly defined, including the process to complete at each stage.<br><br> <br> <br><br>• Development is more easily planned through identifying suitable timescales. | • Difficult to include changes to the project once a stage is completed.<br><br> <br> <br><br>• User involvement is limited, so user feedback may not be implemented.                                            |






#new-section
## Prototyping #section-heading

#definition
**Prototype** : Early version of the software with limited functionality to demonstrate how it looks and works.  
- Provides the client **a feel** of the applications functionality.
- Client can compare prototype against **requirements specification** of system. 

### Types of Prototyping #h3

#terms
1. Evolutionary Prototyping
	- A prototype is created which shows the core functionality and design of system
	- The prototype is presented to client, who provides feedback
	- Prototype is refined and presented again
	- The cycle of **iterations** continues until all queries are clarified.
	- The initial prototype becomes the final product. 

2. Incremental Prototyping 
	- creates separate prototypes for multiple parts or features of the system.
	- Each prototype is for a different feature and run their own cycle of feedback and implementation.
	- Each prototype is **iterated** over.
	- The final changes from these individual prototypes are combined to create the product. 
	- Each prototype is functional and can be used by the client, until the next one is ready. 
	- Only requirements that are well understood are developed. 


3. Throwaway Prototyping
	- This is disregarded once the final system had been developed
	- Only for reference for the client.
	- **never becomes part of the completed system**
	- Mainly for : 
	  -> exploring new ideas or variations of system
	  -> testing and trying out functionalities. 
	  -> **simulate** processes
	- The system can be fine-tuned, in a **cost-effective** way. 

4. Rapid prototyping
	- Prototype to immediately build features , or system functionality with the sole purpose of gathering user feedback
	- Prototype's can be included in the final system. 
	- Used to understand system requirements, example if user's needs are vague. 
	- Find design flaws in system , can be fixed easily in a prototype (compared to actual system)
	- Testing new user interfaces. 



### Advantages and Disadvantages of Each Type of Prototyping #h3

#adv-dis-many

| **Type of Prototyping** | **Advantages**                                                                                                                                         | **Disadvantages**                                                                                                                                                     |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Evolutionary**        | • Allows for the system to be refined over time.<br><br> <br> <br><br>• Users are closely involved.                                                    | • User involvement can lead to additional requirements being specified.<br><br> <br> <br><br>• Frequent changes to the prototype need to be carefully managed.        |
| **Incremental**         | • Functioning parts of the system are available from an early stage of development.<br><br> <br> <br><br>• Changes can be made based on user feedback. | • Careful planning is needed to ensure prototypes can integrate with the whole system.<br><br> <br> <br><br>• Key features for each increment need to be identified.  |
| **Throwaway**           | • Ideas can be quickly explored and discussed.<br><br> <br> <br><br>• User requirements can be clearly determined.                                     | • Prototypes cannot be used within the new system.<br><br> <br> <br><br>• Effort may be wasted if the ideas in a prototype are not incorporated into the system.      |
| **Rapid**               | • Feedback can be gained quickly from the user.<br><br> <br> <br><br>• Prototypes form part of the new system.                                         | • Prototypes may have limited functionality due to the rapid speed of development.<br><br> <br> <br><br>• Can be challenging to integrate prototypes into the system. |
