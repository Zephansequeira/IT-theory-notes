--

# CHP 1: Data and Information

---

## --> Data vs information

    > Data : a random string of text,numbers,letters. Has no meaning ;
    > Information : data with meaning and context ;

## --> Direct Data vs Indirect Data

> Direct Data: must be used for the purpose collected;

        -Questionnaires
        -Interviews
        -Obeservation
        -Data Logging

> Indirect : 3rd party, collected for different purpose;

        -Weather Data {
            Sensors:
            T[K]
            Pressure
            Wind [speed , direction]
            Humidity
            Rain-fall
            ultraviolet
        }
        -Census
        -Voting systems
        -Books,Libraries

    > Advantages & Dis
        - how do i write this down
    ![alt text](image.png)

## --> Quality of information

    > Accurary
    > Relevance
    > Completeness
    > Level Of Detail
    > Age

## --> Encryption

    # Scrambling data so it can only be accessed with decryption key. [ no unauthorized access ]

> Symmetric {

        Same key is used to encrypt and decrypt data by sender and receiver.
    }

> Asymmetric {

        Data Encrypted (by recepient) -- public key
        Data Decrypted (by receiver) -- private key
        .private key is sent to receiver by recepient. A matching private key decrypts using same *algorithm*
    }
    > Adv & Dis

    > Digital Certificate {
        # unique to every user
        -organisation name
        -Date of issue
        -User's *public key*
        -User's email id
        -User's country
        -organisation that issued the certificate
    }

> Protocols

        # Set of rules to encrypt data
        -SSL & TLS {
            Uses Asymmetric encryption for websites
            Establish secure connection
            *Symmetric* keys created -- faster connection.
        }

        -IPSec {
            when sending data packets over the internet
            authentic
            secure
        }

        -TCP/IP {
            sending and receiving data
            NOT SECURE TRANSMISSION
        }

    > Protocols ADJ & DIS

## --> Accuracy of Data

> Validation methods

        #Checking Data matches the rules set.
        -Presence
        -Type
        -Lenght
        -Character
        -Digit
        -Range
        -Format
        -Lookup

> Verification methods

        #Checking Data entered *matches the original source*
        -Visual
        -Double Data Entry
        -Hash Totals
        -Control Totals
        -Parity
        -CheckSum
        -
    > Adj and Dis

## --> Data Processing

> Real-time {

        #Data input processed asap and outputs generated.
        -Microprocessor controlled systems

        --Input---Processing---Output--
            |           |          |
            |        Storage       |
            |                      |
            --------feedback--------

        -Greenhouses
        -CHS
        -Burglar Alarms
        -Traffic Lights

}

> Batch {

        #ALL operations and transactions are stored in *long-queue* - processed at a later date *without user interaction*
        eg: Credit card transaction's during the day.

        -Master Files: Stores data about a specific topic (eg: employee's headcount)
        -Transaction File: Used to update the master file (eg: employee's left, new joinee)
        -Error File: KEeps record of all invalid data from transaction file.
        !add video
        !Add example

        -Adv & Dis

}

> Online {

        #real-time processing for online websites and transactions (amazon) .
        eg: Airline booking -- transactions are processed in order
        -Online-payments
        -EFT's
        -Automatic-Stock-Control
        -Business_to_Business

}

---

# CHP 2: HARDWARE AND SOFTWARE

---

## --> Mainframe and Supercomputers

    #Mainframe : a large computer with multiple *terminals*
    #Supercomuter : large computer can perform *parallel processing* and solve complex problems
    [KEY: Parallel Processing -- multiple executions, programs carried out at once]
    > Characteristics
        -Longevity
        -Security {
            multiple layer's of security.
        }
        -Reliability {
            components can self-check, code can be updated easily.
        }
        -Availability {
            are constantly operating -- are redundant
            [KEY: redundancy -- spare parts that replace main components incase of failture]
        }
        -Serviceability {
            hardware components can be replaced while the system is running. 'hot-swappable'
        }
        -Fault Tolerance {
            #How long can a server run, before it's parts fail. Server's resistance to failure.
        }
        -Volume {
            process large-volume of data -- parallel .
        }

        -Heat maintenance

        -Number of Processors

        -Performance metrics {
            @MFLOPS - millions of floating point instructions per second.
            @FLOPS - floating point instructions per second.
        }


    > Adj & Dis

## --> System Software

    #required to run the systen

> Operating System

        #manages the hardware of the system
        Application--Operating_System--Hardware
        -allocating memory
        -security
        -closing , opening files
        -processor memory

> Device Drivers {

        software with an external hardware component, it has customized code for that specific component. eg: wireless mouse
    }

> Translators

        # translates high level programming language into simple code the computer can understand.
        -Compilers {
            [KEY:
            SOURCE FILE -- originial high level program code
            EXECUTABLE FILE -- translated one, machine code ]

            Program --Compiler--Executable_file--CPU
            *translate all code at once
            *only compile for the specific operating system, only works on that one
            eg: Windows ; won't work for LINUX

        }
        -Interpreters {
            *translate code line-by-line
        }

        - Cross-Compiler {
            # allow developers to generate executable code for different operating systems.
        }


        - Linkers {
            Computer programs comprise multiple modules that compile into separate object files, which a linker then combines into a single executable.
            Eg: OMNIFOOD Webpage : media_queries object file , css object file.
        }

## --> Utility Software

    # Performs maintainance checks on the computer system. [ /= operating system ]

> Anti-virus {

        anti-malware -- scans and protects against viruses, adware, spyware. Monitors system behavior, quarantines threats.
    }

> Backup {

        creates *redundant* data storage copies; users control selection of data and files to back up.
    }

> Data compression {

        reduces file sizes -- quicker transfer and lower storage requirements. Inc speed of data transmission
    }

    > Disk defragmentation

    > Formating {

    }

    > File Management

- Disk defragmentation

> Fragmentation

> defragmentation

- Formating

> Low Level- High Level

> Partitioning

- File Management

## --> Types of Software

> Custom-written {

        #software written to meet specific requirements of the client . eg: Adobe
    }

> Off-the-shelf {

        #already existing software, for a larger audience, general purpose eg: Word
    }

> Proprietary {

        # software sold for a license; eg: subcription apps.
    }

> Open-source {

        # The source code of the software is freely available , and the software is open to use.  eg: VsCode
    }

## --> User Interfaces

    #allows the user to interact with the computer system.

> Command line {

        user has to enter commands to communicate
        very little memory use
        programming is needed
        time-consuming
    }

> Graphical {

        graphics -- wimp
        take up memory
        modern PC's
    }

> Gesture {

        by hand, facial gestures eg: Vision Pro
        *only a limited movt area
        *tracking problem. -- accuracy
        *confusing
    }

> Dialogue {

        by voice, eg: alexa
        - difficulty in recognizing people's voices
    }

---

# CHP 3: Monitoring and COntrol

---

## --> Sensors

    #collect data continuously from the environment. (input device)
    {
        works 24/7
        harmful environments
        accuracy
    }

## --> Actuators

    #Used to control the output; physical part of the control system. Operate other devices
    > Various types
    > Adj & Dis

## --> Calibration \*\*

    #ensure sensors record accurate data readings.

    --level-of-offset
    --linearity
    --sensitivity

    *calibration ref: used to check the calibration against, this is the 100% accurate value.

    - one-point {
        1 value of sensor reading taken to calibrate the device.
        eg: Sensor reading -> 20K , Thermomemter -> 22K
        Calibrate (offset) -> -2K
    }

    - two-point {
        2 readings of sensor are take to calibrate the device.
        eg: 0K and 100K
        Inc accuracy
    }

    - multipoint {
        r > 3 , from sensor to calibrate.
        eg: 20K , 40K , 60K , 100K <-Temperature
        - offsets could be : 20K +2K , 40K normal , 60K -1K , 80K +5K.
    }

- one-point

- two-point

- multi-point

## --> Microprocessor controlled devices

    #controls and manages the instructions received, and sets actionable tasks .

--< Control Systems \[ + adj v dis ]
\*for control systems the whole working is needed to be given in a diagram format.

    > Algorithm : a set of instructions and steps to achieve a specific outcome.

---

# CHP 5: eSecurity

---

## --> Personal data \[geotags]

- How to Keep Data safe? 1. Remove geotags from photos/ videos 2. Check data shared on social media accounts 3. Ensure personal data shared to freinds is appropriate 4. Block and report unknown users 5. Do not use your real name online, real address Annoymising information
  - aggregating information : combining data of an individual from various sources. eg: medical bills online with health data from smartwatch.

  - Duty of Confidence : an agreement between an organization and the client ; that the clients data cannot be shared to other sources without the clients permission.

  - How To keep Data secure?
    1. Use strong passwords (define strong password)
    2. Use unique passwords ; not related to person's information like birth date
    3. Use BIometrics when possible
    4. Enable 2 factor authorization ; eg password and username with OTP on smartphone/email.
    5. Use encryption when possible ; only accessed by certain users
    6. Regularly install system updates -- ensure PC is UP_TO_DATE
    7. Install anti-virus software to prevent malware
    8. WHen online, ensure the sites are SSL protected (lock sign)
    9. wHEN ONLINE, only visit trusted websites and check known sender messages

  VPN : An encrypted connection that can be used to send data safely over the internet. [Virtual Private Network]

  -Smishing
  -Vishing
  -Phishing
  -Pharming

  -Prevent Misuse advantages and disadvantes ( will be added later )

## --> Malware

    - a software used to disrupt or damage a computer system or gain unauthorized access. Can be used to share personal data.

    Types of malware:

- Virus

- Trojan

- Worms

- Spyware

- Adware

- Rootkit

- Malicious bots

- Ransomware
  - Uses of malware :
    1. Fraud
    2. Theft
    3. Industrial Esponage
    4. Sabotage

  -Consequences (organisations): 1. loss of business 2. loss of time and money (finances) 3. loss of customers 4. customers might buy rival company products 5. loss of reputation 6. loss of investors 7. loss of market share / dominance

  -Consequences (people): 1. loss of time and money 2. loss of wealth 3. put's stress - health conditions 4. loss of job 5. loss of personal data

  -Advantages and disadvantes ( will be added later )

# CHP 6: The digital age

    - What is the digital Divide?
    == difference in ability to access modern tech. [ between demographic groups , economic areas ]

1. Artificial Intelligence [AI] = the use of computer programs that can stimulate the use of human intelligence

## --> Causes & Effects

Causes:

1. Access to electricity
2. Cost of technology
3. ability to repair devices
4. Access to internet and wireless technology
5. Availibility of tech

## --> Groups Affected

# DESIGN

--> Adopt the #savemyexams style

[ Header / Top Nav (Chapters links) ]

========================
| Chapter 1: Data & Info | ← Hero area / intro banner
| “Data, Info & Quality” |
========================
\*Same format above for rest of the chp's

[ Sticky Sidebar / TOC:
• Data vs Information
• Direct / Indirect
• Quality of Info
• Encryption
• Validation / Verification
• Data Processing
]
\*sidebar like #savemyexams - link to specific content in the page itself.

\*all the content will be written like save my exam on a specific page width. space around. Feel of a page.
→ Main Content Column:

1. **Data vs Information**
   - Card Left = Data (definition + icon)
   - Card Right = Information

2. **Direct vs Indirect Data**
   - Two side panels / boxes
   - Below: small example boxes

3. **Quality of Information**
   - A bullet list / icon list
   - Maybe small “show more” expand for detailed notes

4. **Encryption**
   - Tabbed or side-by-side: Symmetric vs Asymmetric
   - Under each: advantages/disadvantages (accordion)
   - A small table comparing SSL / TLS / IPSec

5. **Validation vs Verification**
   - Two boxes side by side
   - Under each: list of techniques

6. **Data Processing**
   - Big flow diagram (input → process → output)
   - Then types: Real time / Batch / Online
     - Each type in its card with pros/cons

7. **Exam Tips / Key Terms / Tricks**
   - Several small highlight boxes at the bottom or floating along edges

8. **(Optional) Mini Quiz / Self-Check**
   - 3–5 MCQs on this chapter

[ Footer ]

# \*\*CHP 13: New and emerging technologies

# Artificial Intelligence (AI)

### What is Artificial Intelligence?

Artificial Intelligence (AI) is technology that enables computers to perform tasks that normally require human intelligence. AI systems can:

- Learn from data
- Recognise patterns
- Make decisions
- Solve problems
- Recognise speech and images
- Improve performance over time

Unlike normal programs that always follow fixed instructions, AI can adapt its behaviour based on experience using machine learning.

### Machine Learning

Machine Learning (ML) is a branch of AI that allows computers to learn from data without being explicitly programmed for every situation.

The AI analyses a knowledge base (training data) to identify patterns and relationships. As it processes more data, it improves the accuracy of its future decisions.

### AI Learning Process

| Stage       | Description                                                  |
| ----------- | ------------------------------------------------------------ |
| Input       | AI receives data from sensors, users or databases            |
| Processing  | Machine learning algorithms identify patterns                |
| Learning    | AI compares results with previous data and improves accuracy |
| Decision    | AI chooses the most appropriate response or action           |
| Improvement | Performance improves as more data is analysed                |

### Autonomous Transport Systems

Autonomous transport systems operate without direct human control by using AI, sensors and machine learning to make decisions.

### Self-Driving Cars

Self-driving cars use Artificial Intelligence, cameras, sensors, radar, LiDAR and GPS to safely navigate roads.

The AI continuously detects:

- Roads and lanes
- Traffic signs
- Other vehicles
- Pedestrians
- Obstacles

It processes this information in real time to control:

- Steering
- Braking
- Acceleration
- Parking

### Features of Self-Driving Cars

| Feature           | Description                                              |
| ----------------- | -------------------------------------------------------- |
| Purpose           | Transport passengers without a human driver              |
| Main Technologies | AI, GPS, cameras, radar, LiDAR, sensors                  |
| Inputs            | Road conditions, traffic, pedestrians, speed limits, GPS |
| Processing        | AI analyses surroundings and predicts safe actions       |
| Outputs           | Steering, braking, acceleration and parking              |

### Advantages vs Disadvantages

| Advantages                                       | Disadvantages                                               |
| ------------------------------------------------ | ----------------------------------------------------------- |
| Reduces accidents caused by human error          | Cannot fully understand complex moral or ethical situations |
| No fatigue or distracted driving                 | Software or sensor failures can be dangerous                |
| Can improve traffic flow                         | Expensive technology                                        |
| Provides mobility for elderly or disabled people | Requires highly accurate maps and reliable sensors          |

### Autonomous Trains

Autonomous trains operate automatically using AI, sensors and predefined railway tracks.

Unlike cars, trains travel on fixed routes, making them simpler to automate because there are fewer possible paths and obstacles.

The system automatically controls:

- Speed
- Braking
- Door operation
- Station stopping
- Safe train spacing

### Features of Autonomous Trains

| Feature    | Description                                                    |
| ---------- | -------------------------------------------------------------- |
| Purpose    | Operate trains without a driver                                |
| Inputs     | Track signals, train location, speed, distance to other trains |
| Processing | AI determines safe speed and stopping positions                |
| Outputs    | Controls movement, braking and doors automatically             |

### Advantages vs Disadvantages

| Advantages                          | Disadvantages                                                                 |
| ----------------------------------- | ----------------------------------------------------------------------------- |
| Lower operating costs               | Cannot physically inspect faults or emergencies                               |
| Eliminates driver fatigue           | Technical failures may disrupt services                                       |
| Consistent driving and scheduling   | Passengers may trust human operators more                                     |
| Accurate stopping and speed control | Limited ability to respond to unexpected situations requiring human judgement |

### Exam Keywords

- Artificial Intelligence (AI)
- Machine Learning (ML)
- Knowledge Base
- Training Data
- Pattern Recognition
- Decision Making
- Autonomous System
- Sensors
- GPS
- LiDAR
- Automation
- Real-time Processing

# Augmented Reality (AR)

## What is Augmented Reality?

Augmented Reality (AR) overlays **computer-generated content onto the real world**.

Unlike Virtual Reality, AR **does not replace reality**. Instead, it enhances the user's surroundings with digital elements such as:

- Images
- Text
- Audio
- Videos
- 3D Models
- Animations

AR creates an **interactive experience** by combining the real environment with virtual objects.

---

## How AR Works

| Stage      | Description                                                                               |
| ---------- | ----------------------------------------------------------------------------------------- |
| Input      | Camera, sensors and GPS collect information from the surroundings                         |
| Processing | Device analyses the environment and determines where digital objects should appear        |
| Output     | Digital content is displayed on the screen or smart glasses, overlaid onto the real world |

---

## Applications of AR

### Shopping & Retail

| Use                         | Benefit                                           |
| --------------------------- | ------------------------------------------------- |
| Preview furniture in a room | Helps customers visualise products before buying  |
| Virtual clothing try-on     | Allows users to test different styles and colours |

### Gaming

| Example    | Purpose                                                                        |
| ---------- | ------------------------------------------------------------------------------ |
| Pokémon GO | Places virtual characters into the real world using the phone's camera and GPS |

### Medicine & Healthcare

| Application                | Benefit                                                           |
| -------------------------- | ----------------------------------------------------------------- |
| Smart glasses for surgeons | Displays patient records without looking away                     |
| Medical scans overlay      | Highlights organs, blood vessels and problem areas                |
| Live patient data          | Shows heart rate, oxygen levels and blood pressure during surgery |
| Magnified view             | Improves precision during operations                              |

---

## Advantages vs Disadvantages of AR

| Advantages                                      | Disadvantages                                |
| ----------------------------------------------- | -------------------------------------------- |
| Improves visualisation of objects               | Expensive hardware/software                  |
| Interactive learning experience                 | Battery intensive                            |
| Assists surgeons and engineers                  | Privacy concerns due to cameras              |
| Enhances shopping and gaming                    | Requires compatible devices                  |
| Increases customer confidence before purchasing | Digital overlays may sometimes be inaccurate |

---

# Virtual Reality (VR)

## What is Virtual Reality?

Virtual Reality (VR) creates a **fully computer-generated 3D environment** that completely replaces the real world.

Users become **immersed** in the virtual environment using a VR headset and often interact using controllers, gloves or motion sensors.

---

## How VR Works

| Stage      | Description                                                                 |
| ---------- | --------------------------------------------------------------------------- |
| Input      | Headset sensors, cameras, controllers and motion trackers detect movement   |
| Processing | Computer renders a 3D virtual environment in real time                      |
| Output     | Headset displays immersive visuals and audio that respond to user movements |

---

## Applications of VR

### Gaming

- Immersive gameplay
- Realistic environments
- Motion-controlled interaction

### Medicine

- Surgical training
- Medical simulations
- Risk-free practice before real operations

### Scientific Research

| Use                     | Benefit                     |
| ----------------------- | --------------------------- |
| Molecular modelling     | Visualise complex molecules |
| Engineering simulations | Test designs safely         |
| Medical research        | Develop and test treatments |

### Tourism

| Use                  | Benefit                             |
| -------------------- | ----------------------------------- |
| Virtual tours        | Visit locations without travelling  |
| Holiday previews     | Helps customers choose destinations |
| Heritage experiences | Explore historical sites virtually  |

---

## Advantages vs Disadvantages of VR

| Advantages                        | Disadvantages                      |
| --------------------------------- | ---------------------------------- |
| Fully immersive experience        | Expensive equipment                |
| Safe training environment         | Motion sickness may occur          |
| Realistic simulations             | Requires powerful hardware         |
| Enables remote collaboration      | Users cannot see the real world    |
| Useful for education and research | Long-term use may cause eye strain |

---

## AR vs VR

| Augmented Reality (AR)                 | Virtual Reality (VR)                   |
| -------------------------------------- | -------------------------------------- |
| Adds digital objects to the real world | Creates a completely virtual world     |
| User still sees their surroundings     | User cannot see the real environment   |
| Uses phones, tablets or smart glasses  | Uses VR headset and motion controllers |
| Enhances reality                       | Replaces reality                       |

---

# Robotics

## What is Robotics?

Robotics is the science of **designing, building and programming robots**.

A robot is a machine that performs tasks **automatically or under human control**.

Robots combine **microprocessors, sensors and actuators** to perform actions accurately and repeatedly.

---

## How Robots Work

| Stage      | Description                                                            |
| ---------- | ---------------------------------------------------------------------- |
| Input      | Sensors collect data from the environment                              |
| Processing | Microprocessor analyses sensor data and makes decisions                |
| Output     | Motors or actuators perform actions such as moving, lifting or welding |

---

## Components of a Robot

| Component        | Purpose                                                  |
| ---------------- | -------------------------------------------------------- |
| Sensors          | Detect objects, position, temperature, light or movement |
| Microprocessor   | Processes sensor data and controls the robot             |
| Actuators/Motors | Produce movement or perform actions                      |
| Power Supply     | Provides electrical energy                               |

---

## Applications of Robotics

| Industry          | Example                                               |
| ----------------- | ----------------------------------------------------- |
| Manufacturing     | Welding, painting and assembling vehicles             |
| Healthcare        | Surgical robots and rehabilitation assistance         |
| Warehousing       | Picking, sorting and moving goods                     |
| Agriculture       | Automated harvesting and crop monitoring              |
| Space Exploration | Planetary exploration where humans cannot safely work |

---

# Computer-Assisted Translation (CAT)

## What is Computer-Assisted Translation?

Computer-Assisted Translation (CAT) uses software to **translate text from one language to another**.

CAT tools use **language databases (translation memories)** and grammar rules to generate translations. A human translator can then review and improve the final result.

Unlike human translators, CAT systems may struggle with **idioms, slang and cultural expressions**.

---

## How CAT Works

| Stage      | Description                                                                         |
| ---------- | ----------------------------------------------------------------------------------- |
| Input      | User enters text or document                                                        |
| Processing | Software compares words and phrases with its translation database and grammar rules |
| Output     | Translated text is produced for the target language                                 |

---

## Applications of CAT

| Application            | Benefit                                                     |
| ---------------------- | ----------------------------------------------------------- |
| Business communication | Supports international sales and customers                  |
| Website translation    | Converts foreign-language websites into the user's language |
| Document translation   | Speeds up translation of books, reports and manuals         |
| International meetings | Helps people from different countries communicate           |

---

## Advantages vs Disadvantages

| Advantages                             | Disadvantages                         |
| -------------------------------------- | ------------------------------------- |
| Fast translation of large documents    | May mistranslate idioms and slang     |
| Reduces workload for human translators | Accuracy depends on language database |
| Supports many languages                | Context may be misunderstood          |
| Improves international communication   | Human proofreading is often required  |

---

# Holographic Imaging

## What is Holographic Imaging?

Holographic imaging creates a **three-dimensional (3D) image**, called a **hologram**, using laser technology.

Unlike normal photographs, holograms appear to have **depth** and can be viewed from different angles.

---

## Applications of Holographic Imaging

### Security

| Use              | Benefit                               |
| ---------------- | ------------------------------------- |
| Passports        | Difficult to copy or forge            |
| Credit cards     | Reduces fraud                         |
| Banknotes        | Improves document authenticity        |
| Driving licences | Extra security against counterfeiting |

### Architecture

| Use                    | Benefit                                          |
| ---------------------- | ------------------------------------------------ |
| Building visualisation | Allows architects to present realistic 3D models |
| Customer presentations | Easier to understand than technical drawings     |

---

## Advantages vs Disadvantages

| Advantages                        | Disadvantages         |
| --------------------------------- | --------------------- |
| Highly realistic 3D visualisation | Expensive equipment   |
| Difficult to forge                | Complex technology    |
| Useful for design and security    | High production costs |
| Improves customer understanding   | Limited everyday use  |

---

# Holographic Data Storage

## What is Holographic Data Storage?

Holographic Data Storage stores data inside a **crystal using laser beams** instead of magnetic or optical storage.

It has the potential to store **very large amounts of data in a very small physical space.**

---

## How it Works

| Stage      | Description                                                        |
| ---------- | ------------------------------------------------------------------ |
| Input      | Laser beam carries digital data                                    |
| Processing | Laser beams interfere inside a storage crystal                     |
| Output     | Data is stored as holographic patterns and later read using lasers |

---

## Advantages vs Disadvantages

| Advantages                          | Disadvantages                                |
| ----------------------------------- | -------------------------------------------- |
| Extremely high storage density      | Very expensive technology                    |
| Requires very little physical space | Limited compatibility with current computers |
| Fast data access potential          | Technology still under development           |
| Suitable for large data centres     | Long-term reliability not fully proven       |

---

# 3D Printing

## What is 3D Printing?

3D Printing is the process of creating a **physical three-dimensional object** from a digital **CAD (Computer-Aided Design)** model.

The printer builds the object by adding **thin layers of material** one on top of another (additive manufacturing).

---

## How 3D Printing Works

| Stage      | Description                              |
| ---------- | ---------------------------------------- |
| Design     | Create a 3D CAD model                    |
| Processing | Model is sliced into printable layers    |
| Output     | Printer builds the object layer by layer |

---

## Applications of 3D Printing

| Industry      | Example                              |
| ------------- | ------------------------------------ |
| Dentistry     | Teeth, crowns and dental models      |
| Medicine      | Surgical instruments and prosthetics |
| Construction  | 3D-printed houses                    |
| Manufacturing | Replacement machine parts            |
| Jewellery     | Rings, bracelets and custom designs  |

---

## Bio-printing

Bio-printing uses specialised 3D printers to print:

- Human tissue
- Blood vessels
- Artificial organs

### Benefits

- Reduces need for donor organs
- Supports medical research
- Improves drug testing
- May reduce transplant waiting times

---

## 3D Printing in Space

| Application                | Benefit                                                 |
| -------------------------- | ------------------------------------------------------- |
| Printing replacement parts | Repairs equipment without waiting for resupply missions |
| Manufacturing tools        | Reduces cargo required from Earth                       |

---

## Advantages vs Disadvantages

| Advantages                   | Disadvantages                    |
| ---------------------------- | -------------------------------- |
| Produces customised products | Expensive printers and materials |
| Reduces manufacturing waste  | Slow for mass production         |
| Rapid prototyping            | Limited material choices         |
| Can produce complex designs  | Requires CAD design skills       |

---

# Vision Enhancement

## What is Vision Enhancement?

Vision enhancement uses technology to **improve human vision in conditions where normal eyesight is limited.**

The two main types are:

- Night Vision
- Thermal Vision

---

## Night Vision

Night vision **amplifies available light** to produce a visible image in dark environments.

### Applications

- Military operations
- Security surveillance
- Wildlife observation
- Night navigation

---

## Thermal Vision

Thermal vision detects **infrared radiation (heat)** emitted by objects.

It can detect people, animals and fires even in complete darkness or smoke.

### Applications

| Application         | Benefit                          |
| ------------------- | -------------------------------- |
| Search and rescue   | Locates missing people           |
| Firefighting        | Detects hidden fires and victims |
| Security            | Identifies intruders at night    |
| Wildlife monitoring | Tracks animals using body heat   |

---

## Night Vision vs Thermal Vision

| Night Vision                  | Thermal Vision                          |
| ----------------------------- | --------------------------------------- |
| Amplifies available light     | Detects heat (infrared radiation)       |
| Requires some light           | Works in complete darkness              |
| Often produces green images   | Produces heat maps based on temperature |
| Cannot see through smoke well | Can detect heat through smoke and fog   |

---

## Advantages vs Disadvantages

| Advantages                             | Disadvantages                                               |
| -------------------------------------- | ----------------------------------------------------------- |
| Improves visibility in poor conditions | Expensive equipment                                         |
| Useful for emergency services          | Limited image detail compared to normal vision              |
| Enhances safety and security           | Thermal imaging may be affected by environmental conditions |
| Helps locate people quickly            | Requires power and specialised devices                      |

```

```

# Wearable Computing

## What is Wearable Computing?

Wearable Computing refers to **electronic devices worn on the body** that collect, process and transmit data.

Common wearable devices include:

- Smart watches
- Fitness trackers
- Smart glasses
- Smart clothing
- Smart headsets

These devices often use **sensors, wireless connectivity and mobile apps** to monitor users and provide real-time information.

---

## How Wearable Computing Works

| Stage      | Description                                                                    |
| ---------- | ------------------------------------------------------------------------------ |
| Input      | Sensors collect data such as heart rate, movement, GPS location or temperature |
| Processing | Device analyses the collected data                                             |
| Output     | Displays information, sends alerts or shares data with connected devices/apps  |

---

## Applications of Wearable Computing

| Application        | Example                                             |
| ------------------ | --------------------------------------------------- |
| Fitness tracking   | Steps, calories, heart rate and exercise monitoring |
| Healthcare         | Continuous patient monitoring and emergency alerts  |
| Sports             | GPS tracking and performance analysis               |
| Workplace wellness | Employee fitness reward programmes                  |

---

## Advantages vs Disadvantages

| Advantages                       | Disadvantages                                 |
| -------------------------------- | --------------------------------------------- |
| Continuous health monitoring     | Privacy and security concerns                 |
| Encourages healthier lifestyles  | Limited battery life                          |
| Can detect medical emergencies   | Expensive devices                             |
| Provides real-time fitness data  | Sensor readings may not always be accurate    |
| Hands-free access to information | May become uncomfortable during prolonged use |

---

# Blockchain

## What is Blockchain?

Blockchain is a **distributed digital ledger** that securely stores transactions across multiple computers.

Each **block** contains:

- Transaction data
- Timestamp
- Hash of the previous block

This creates a secure chain of blocks that is extremely difficult to alter.

---

## How Blockchain Works

| Stage          | Description                                                          |
| -------------- | -------------------------------------------------------------------- |
| Transaction    | A new transaction is created                                         |
| Verification   | Network computers validate the transaction                           |
| Block Creation | Verified transaction is stored in a new block                        |
| Linking        | New block is linked to the previous block using cryptographic hashes |
| Storage        | Updated blockchain is copied across the network                      |

---

## Applications of Blockchain

| Application     | Benefit                              |
| --------------- | ------------------------------------ |
| Cryptocurrency  | Secure digital currency transactions |
| Banking         | Faster and more secure payments      |
| Supply chains   | Tracks products throughout delivery  |
| Smart contracts | Automatic execution of agreements    |

---

## Advantages vs Disadvantages

| Advantages                                 | Disadvantages                                     |
| ------------------------------------------ | ------------------------------------------------- |
| Highly secure and difficult to modify      | High energy consumption (some blockchain systems) |
| Transactions are transparent and traceable | Slower than traditional databases                 |
| No single point of failure                 | Expensive computing resources                     |
| Reduces fraud                              | Difficult to modify incorrect data once stored    |

---

# Internet of Things (IoT)

## What is the Internet of Things?

The **Internet of Things (IoT)** is a network of **physical devices connected to the internet** that communicate and exchange data automatically.

IoT devices use sensors to collect information and can make decisions with little or no human intervention.

---

## How IoT Works

| Stage         | Description                                           |
| ------------- | ----------------------------------------------------- |
| Input         | Sensors collect environmental or user data            |
| Processing    | Data is analysed locally or in the cloud              |
| Communication | Devices exchange information over the internet        |
| Output        | Devices perform actions automatically or notify users |

---

## Applications of IoT

| Application  | Example                                        |
| ------------ | ---------------------------------------------- |
| Smart homes  | Smart lights, thermostats and security systems |
| Healthcare   | Remote patient monitoring                      |
| Smart cities | Traffic monitoring and smart parking           |
| Agriculture  | Soil moisture and crop monitoring              |
| Transport    | Real-time navigation and vehicle tracking      |

---

## Advantages vs Disadvantages

| Advantages                                    | Disadvantages                                         |
| --------------------------------------------- | ----------------------------------------------------- |
| Automation improves convenience               | Privacy and security risks                            |
| Real-time monitoring                          | Requires reliable internet connection                 |
| Saves energy and resources                    | High setup costs                                      |
| Remote control of devices                     | Devices from different brands may not be compatible   |
| Improves decision making using real-time data | System failures can affect multiple connected devices |

---

# Molecular Data Storage

## What is Molecular Data Storage?

Molecular Data Storage is an emerging technology that stores digital data inside **molecules**, such as **DNA**.

Because molecules are extremely small, they can store **huge amounts of data in very little physical space**.

---

## How Molecular Data Storage Works

| Stage     | Description                                                       |
| --------- | ----------------------------------------------------------------- |
| Encoding  | Digital data is converted into molecular code                     |
| Storage   | Data is stored within molecules (e.g. DNA)                        |
| Retrieval | Molecular sequences are read and converted back into digital data |

---

## Applications of Molecular Data Storage

| Application         | Benefit                                     |
| ------------------- | ------------------------------------------- |
| Scientific archives | Long-term preservation of research data     |
| Data centres        | Extremely high storage density              |
| Historical records  | Long-lasting storage of important documents |

---

## Advantages vs Disadvantages

| Advantages                                   | Disadvantages                                         |
| -------------------------------------------- | ----------------------------------------------------- |
| Extremely high storage capacity              | Very expensive technology                             |
| Requires very little physical space          | Reading and writing data is slow                      |
| Potential for long-term data preservation    | Requires specialised equipment                        |
| Low energy required for long-term storage    | Often requires extremely low temperatures for storage |
| Suitable for future large-scale data storage | Technology is still experimental                      |

# Impact of New & Emerging Technologies

## Overview

New and emerging technologies have significant impacts on **individuals, organisations and the environment**.

While they improve efficiency, productivity and quality of life, they can also create challenges such as **job displacement, environmental pollution and increased energy consumption.**

---

# Impact on Individuals & Organisations

| Positive Impacts                        | Negative Impacts                                 |
| --------------------------------------- | ------------------------------------------------ |
| Increases productivity and efficiency   | Some jobs become automated                       |
| Improves healthcare and quality of life | Workers may need retraining                      |
| Faster communication and collaboration  | High implementation costs                        |
| Supports innovation and new industries  | Privacy and cybersecurity concerns               |
| Creates new career opportunities        | Organisations must frequently upgrade technology |

---

# Environmental Impact

## Power Consumption

Modern technology requires electricity to operate.

Higher demand for electricity increases energy consumption and, where fossil fuels are used, contributes to **greenhouse gas emissions**.

Using **renewable energy sources** such as solar, wind and hydroelectric power helps reduce environmental impact.

### Advantages vs Disadvantages

| Advantages                                        | Disadvantages                                               |
| ------------------------------------------------- | ----------------------------------------------------------- |
| Renewable energy reduces pollution                | Technology consumes large amounts of electricity            |
| More energy-efficient devices are being developed | Fossil fuel power generation contributes to climate change  |
| Supports sustainable development                  | Growing number of connected devices increases energy demand |

---

## Electronic Waste (E-Waste)

Electronic waste (E-waste) refers to **discarded electronic devices and components**, including:

- Mobile phones
- Computers
- Batteries
- Tablets
- Gaming consoles

Many devices contain **rare metals and hazardous materials** that can pollute the environment if not recycled correctly.

### Effects of E-Waste

| Issue               | Impact                                               |
| ------------------- | ---------------------------------------------------- |
| Landfill pollution  | Toxic chemicals contaminate soil and water           |
| Resource depletion  | Valuable rare metals are wasted                      |
| Battery disposal    | Chemicals such as lithium and lead damage ecosystems |
| Low recycling rates | Increases environmental pollution                    |

---

## AI & Environmental Sustainability

Artificial Intelligence can help reduce environmental impact by analysing large amounts of data and improving efficiency.

### Applications

| Application           | Benefit                                             |
| --------------------- | --------------------------------------------------- |
| Smart traffic systems | Reduces congestion and fuel consumption             |
| Precision farming     | Optimises water, fertiliser and crop growth         |
| Energy management     | Reduces electricity usage                           |
| Climate monitoring    | Predicts environmental changes and weather patterns |

---

## Manufacturing Processes

Emerging technologies make manufacturing **more efficient and automated**.

However, upgrading factories often requires replacing older machinery and electronic components.

### Advantages vs Disadvantages

| Advantages                              | Disadvantages                          |
| --------------------------------------- | -------------------------------------- |
| Reduces material waste                  | Older machines become electronic waste |
| Improves production efficiency          | Expensive factory upgrades             |
| Produces smaller, more powerful devices | Greater demand for rare materials      |
| Automation increases productivity       | Some jobs may be replaced by robots    |

---

# Energy from Wireless Signals

## What is Wireless Energy Harvesting?

Wireless Energy Harvesting is an emerging technology that converts **radio frequency (RF) signals**, such as **Wi-Fi**, into electrical energy.

This energy can power or recharge small electronic devices.

---

## Applications

| Application           | Benefit                                     |
| --------------------- | ------------------------------------------- |
| IoT sensors           | Continuous power without batteries          |
| Smart homes           | Powers low-energy devices automatically     |
| Wearable devices      | Extends battery life                        |
| Environmental sensors | Reduces maintenance and battery replacement |

---

## Advantages vs Disadvantages

| Advantages                                | Disadvantages                           |
| ----------------------------------------- | --------------------------------------- |
| Reduces battery replacements              | Generates only small amounts of power   |
| Supports environmentally friendly devices | Works only near wireless signal sources |
| Ideal for low-power IoT devices           | Not suitable for high-power electronics |
| Lowers maintenance costs                  | Technology is still developing          |

---

# CHAPTER 12

# Digital (Electronic) Currency

## What is Digital Currency?

Digital (Electronic) Currency is **money that exists only in electronic form** and has **no physical notes or coins**.

Unlike traditional currency, it can only be stored and transferred digitally.

---

# Types of Digital Currency

## Cryptocurrency

### What is Cryptocurrency?

Cryptocurrency is a **decentralised digital currency** secured using **cryptography**.

It operates on a **blockchain network** without being controlled by a central authority.

### Characteristics

- Exists only digitally
- Uses blockchain technology
- Decentralised (no central bank control)
- Can be used for payments or investment
- Value is highly volatile

### Uses

- Online purchases
- Investment and trading
- International money transfers
- Digital financial services

### Advantages vs Disadvantages

| Advantages                     | Disadvantages                         |
| ------------------------------ | ------------------------------------- |
| Fast international payments    | Highly volatile value                 |
| Lower transaction fees         | Limited acceptance by businesses      |
| Secure blockchain transactions | Risk of scams and cybercrime          |
| No central authority required  | Transactions are difficult to reverse |

---

## Central Bank Digital Currency (CBDC)

### What is CBDC?

A **Central Bank Digital Currency (CBDC)** is a **government-issued digital currency** controlled by a country's **central bank**.

Unlike cryptocurrencies, CBDCs are **regulated and backed by the government**.

### Characteristics

- Issued by the central bank
- Digital version of national currency
- Government regulated
- Used alongside physical cash

### Uses

- Everyday payments
- Government transactions
- Digital banking
- Retail and business payments

### Advantages vs Disadvantages

| Advantages                   | Disadvantages                   |
| ---------------------------- | ------------------------------- |
| Government-backed and stable | Reduced financial privacy       |
| Secure and regulated         | Requires digital infrastructure |
| Faster digital payments      | Dependent on government systems |
| Reduces counterfeit money    | Vulnerable to cyber attacks     |

---

## Stored-Value Cards

### What are Stored-Value Cards?

Stored-value cards are **prepaid payment cards** that store a fixed amount of money before use.

The balance decreases as purchases are made.

---

### Types of Stored-Value Cards

| Type                  | Purpose                                     |
| --------------------- | ------------------------------------------- |
| Gift Cards            | Purchases from specific retailers           |
| Travel Cards          | Bus, train and metro payments               |
| Prepaid Cards         | Everyday purchases without a bank account   |
| Travel Currency Cards | Stores foreign currencies for travel        |
| Multi-purpose Cards   | Shopping, bill payments and ATM withdrawals |

---

### Closed-Loop vs Open-Loop Cards

| Closed-Loop Card                       | Open-Loop Card                  |
| -------------------------------------- | ------------------------------- |
| Used only with one retailer or service | Accepted by multiple businesses |
| Usually cannot be reloaded             | Can be topped up multiple times |
| Limited usage                          | More flexible                   |

---

### Advantages vs Disadvantages

| Advantages                      | Disadvantages                        |
| ------------------------------- | ------------------------------------ |
| Easy budgeting                  | Limited balance                      |
| No bank account required        | Some cards have expiry dates or fees |
| Convenient for gifts and travel | Lost cards may not be recoverable    |
| Reduces cash handling           | May only work at selected merchants  |

---

# Centralised Systems

## What is a Centralised System?

A **Centralised System** is one where **a single organisation controls and manages all transactions and records**.

Examples include:

- Banks
- Credit cards
- Debit cards
- Electronic Point of Sale (EPOS)
- PayPal
- Visa

---

## Characteristics

- Controlled by one organisation
- Transactions are monitored and regulated
- Customer records stored centrally
- Easier to recover accounts and payments

---

## Advantages vs Disadvantages

| Advantages                            | Disadvantages                       |
| ------------------------------------- | ----------------------------------- |
| Strong regulation and security        | Transaction fees                    |
| Fraud protection                      | Single point of failure             |
| Easy customer support                 | Slower international transfers      |
| Easier to reverse fraudulent payments | Requires trust in central authority |

---

# Decentralised Systems

## What is a Decentralised System?

A **Decentralised System** has **no single authority controlling transactions**.

Instead, multiple computers (nodes) work together to verify and record transactions.

Examples include:

- Bitcoin
- Litecoin
- Blockchain networks
- Peer-to-peer (P2P) payment systems

---

## Characteristics

- No central authority
- Transactions verified by network participants
- Uses blockchain technology
- Highly transparent and secure

---

## Advantages vs Disadvantages

| Advantages                       | Disadvantages                           |
| -------------------------------- | --------------------------------------- |
| Lower transaction fees           | Difficult to trace illegal transactions |
| No single point of failure       | Limited legal regulation                |
| Highly secure through blockchain | Transactions cannot easily be reversed  |
| Greater user control             | Price volatility (cryptocurrencies)     |

---

# Centralised vs Decentralised Systems

| Centralised                         | Decentralised                            |
| ----------------------------------- | ---------------------------------------- |
| Controlled by one organisation      | Controlled by a distributed network      |
| Banks verify transactions           | Network participants verify transactions |
| Easier customer support             | No central customer support              |
| Transactions can often be reversed  | Transactions are usually permanent       |
| Higher transaction fees             | Lower transaction fees                   |
| Examples: Banks, Visa, PayPal, EPOS | Examples: Bitcoin, Litecoin, Blockchain  |

# Blockchain and Digital Currencies

## What is Blockchain?

A **blockchain** is a **distributed digital ledger** used to record transactions securely.

It was originally developed for **cryptocurrencies**, but can also be used to:

- Track company assets
- Record patents
- Track ownership

---

## How Blockchain Works

A blockchain consists of **blocks**, where each block contains transaction information.

Each block is **linked to the previous block**, forming a chain.

```text
Block 1 → Block 2 → Block 3 → Block 4
```

Once a transaction is recorded, it is **very difficult to change or delete**.

If a mistake occurs, a **new transaction is recorded to correct it** rather than changing the original transaction.

---

## Distributed Ledger

A **ledger** is a record of transactions.

In a blockchain, the ledger is **distributed across many computers** rather than being stored and controlled by one central organisation.

This means there is **no single central authority controlling the entire ledger**.

Blockchain therefore operates as a **decentralised, peer-to-peer system**.

---

## Why is Blockchain Secure?

- The ledger is distributed across many computers.
- Blocks are linked together.
- Recorded transactions are difficult to alter.
- Changes to the blockchain can be detected.
- It provides a permanent record of transactions.

Therefore, blockchain is considered **tamper-resistant**.

---

# Digital Currencies

A **digital currency** is money that exists in electronic form.

A **cryptocurrency** is a type of digital currency that uses **cryptography to secure transactions**.

Examples:

- Bitcoin
- Litecoin
- Ethereum

Cryptocurrencies commonly use blockchain to record transactions.

---

# Impacts and Risks of Digital Currencies

## Individuals

### Advantages

- Can make international payments without relying entirely on traditional banking systems.
- Can potentially make profits if cryptocurrency increases in value.

### Disadvantages

- Not everyone has access to the required technology or internet.
- Users may lack the technical knowledge needed.
- Cryptocurrency values can be **extremely volatile**, so people can lose large amounts of money.
- Transactions may be difficult or impossible to reverse.

---

## Businesses

### Advantages

- May reduce some banking and transaction fees.
- Can make international payments more easily.
- Blockchain provides a secure record of transactions.

### Disadvantages

- Cryptocurrency prices can change rapidly, affecting business profits.
- Cryptocurrency is not accepted as widely as traditional currencies.
- Businesses may still need traditional payment systems.
- Changes in cryptocurrency regulations can affect businesses.

---

## Governments

### Disadvantages

- Governments may have **less control over the money supply and national economy** if cryptocurrency becomes widely used.
- Cryptocurrency can make some illegal financial activity more difficult to detect.
- Governments may need to introduce regulations to control its use.

### Advantage

- Blockchain can provide transparent and traceable records that could be useful for monitoring transactions and assets.

---

## Global Economy

### Advantages

- Digital currencies can make **international transactions easier** because they are not tied to one country's currency.
- There may be less need for currency conversion.

### Disadvantages

- If cryptocurrency becomes widely used, its high volatility could create greater economic risks.
- It is more difficult for individual governments to control a currency that does not belong to one country.
- Greater adoption could increase its impact on the global economy.

# Data Mining

## What is Data Mining?

**Data mining** is the process of **searching through and analysing large amounts of data to identify patterns and trends**.

The results can be used to:

- Predict future trends
- Understand customer behaviour
- Support decision-making
- Detect problems such as fraud

---

## Data Warehouses

A **data warehouse** is a **central collection of data** where large amounts of **past and current data** are stored together.

Having data in one place makes it easier to analyse and identify patterns.

### Why are powerful computers needed?

Data mining involves processing **huge amounts of data**, often very quickly.

For example, financial institutions may need to analyse large amounts of stock-market data in seconds to identify trends and make decisions.

---

# Stages of Data Mining

There are **6 main stages**.

## 1. Business Understanding

The organisation identifies its **objectives** and decides what it wants to find out.

A **data mining plan** is created, including:

- Objectives
- Required resources
- Constraints
- Questions that need to be answered

---

## 2. Data Understanding

Data is **collected from available sources**.

The data is checked for:

- Accuracy
- Integrity
- Suitability
- Whether enough data has been collected

---

## 3. Data Preparation

The data is prepared so it can be analysed.

### Selection

Only the **relevant data** is selected.

### Cleansing

Errors, inconsistencies, duplicate data and missing values are dealt with.

### Construction and Formatting

The data is put into the **correct format and structure** for analysis.

> **This is usually the most time-consuming stage.**

---

## 4. Data Modelling

Different **models and scenarios** are created to predict possible outcomes.

The data is analysed using these models to determine which outcomes are most likely.

For example, a car manufacturer could model different **prices, colours and features** to predict which new car would be most successful.

---

## 5. Evaluation

The results of the models are **reviewed and evaluated**.

The organisation checks whether the results meet its original objectives.

The results may reveal **new business requirements**.

---

## 6. Deployment

The findings are **presented to stakeholders**.

The organisation then uses the results to decide what **actions should be taken**.

If the results are not suitable, the data mining process can be repeated using different data or models.

---

# Uses of Data Mining

## Businesses

Businesses can use data mining to:

- Predict customer spending habits
- Predict product trends
- Improve customer relationship management (CRM)
- Identify suitable employees
- Increase sales and profits
- Personalise advertising

### Data Profiling

**Data profiling** is using information about a person's behaviour and preferences to create a profile of them.

This can be used to provide **targeted/personalised advertising**.

---

## Financial Institutions

Data mining can be used to:

- **Detect fraudulent transactions**
- Identify unusual patterns
- Analyse financial trends

---

## Healthcare

Data mining can be used to:

- Improve patient care
- Identify patterns in diseases
- Predict the number of patients likely to visit
- Help hospitals plan staffing levels
- Analyse medical and genetic data

---

## Research

Data mining can analyse large amounts of research data.

It is used in areas such as:

- Pharmaceuticals
- Engineering
- Space exploration
- Technology
- Bioinformatics

**Bioinformatics** involves analysing biological data to identify patterns, such as those related to genes and diseases.

---

## National Security and Surveillance

Governments can use data mining to analyse:

- CCTV footage
- Telephone data
- Intelligence data

This can help identify **possible criminal or terrorist activity** and improve national security.

### Risks

- Can **breach people's privacy**, especially if data is collected without their knowledge or consent.
- Data mining can only **predict what may happen**, not guarantee what will happen.
- An innocent person could be incorrectly identified as suspicious.

---

## Corporate Surveillance

**Corporate surveillance** is when a company monitors people's **behaviour and activities**.

Companies may analyse customer data to:

- Understand customer behaviour
- Improve products
- Create targeted advertising
- Sell information to other companies

### Risk

This can be controversial if companies collect or use people's data **without permission**.

---

## Social and Economic Trends

Governments and organisations can use data mining to:

- Identify social and economic trends
- Predict future events
- Prepare for possible crises
- Help governments make better decisions

For example, data from a previous pandemic could be analysed to help governments prepare for future pandemics.
