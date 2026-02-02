# Specification

Created by: Aurélien
Created time: March 11, 2024 2:19 PM

# Goal

# Micro Services List

## 1- Authentication

Description: This microservice is designed to manage the entire user authentication cycle. This includes registration, connection, disconnection and management of JWT tokens. It supports internal, platform-specific authentication, as well as authentication via Google.

Key features:

- User registration.
- User login/authentication.
- User logout.
- JWT generation and validation for user sessions.
- Integration of Google authentication for simplified login.

## 2- Scheduling

Description: This microservice offers users the ability to plan their trips by defining destinations, modes of travel, and departure and return dates.

Key features:

- Destination selection.
- Choice of travel mode (plane, train, car, etc.).
- Definition of departure date.
- Return option with specific date for round trips.

## 3- Events

Description: This microservice provides information about various events and places to visit during the journey, including sightseeing tours, concerts, bars and restaurants.

Key Features:

- Sightseeing suggestions based on destination.
- Information on available concerts and cultural events.
- Recommendations for bars and restaurants according to the user's preferences.

# Architecture Diagram

[https://lucid.app/lucidchart/c8d1e046-f90b-40b1-8130-ebce4165419a/edit?viewport_loc=-1160%2C-376%2C3308%2C1511%2C0_0&invitationId=inv_8cc7f44b-d066-4dbb-a4ba-6493f4d30174](https://lucid.app/lucidchart/c8d1e046-f90b-40b1-8130-ebce4165419a/edit?viewport_loc=-1160%2C-376%2C3308%2C1511%2C0_0&invitationId=inv_8cc7f44b-d066-4dbb-a4ba-6493f4d30174)

![Untitled](Untitled.png)

# MCD

[https://www.mocodo.net/?mcd=eNptUMFuwyAMvecr_AEc2u22ww5Tu9PUTVV6nlhgkzUCyLiR8ve1g0I6aRzgvYdt3uNSPD0BuoucBr6RCp_s6A0EuyI_Wgzd4fXRwOd-D7Vyd3qGcwq-O7-_HXWAEgNROhZZV0928qGfs9eCjRnghmVuHdsT5jp2K-xUrL16WdgSHyyrp-gqcD6LeCWBlggnGwxkwkH4_ZPdS0q_GH_0Bfg7dc0evz58ymr9OPnIq-1GarhGxfhDdb5I1fp2u6DWL-acI1-KgQF5lj1dI9Os_ssgNhhTlG9B1k_UnKXF-C_1ovU4Vq2CO6s30IGexg==](https://www.mocodo.net/?mcd=eNptkLFuAyEMhneewg_A0HTs0KFKO0YdLnNEDreyygEyzlX39jGHjkulLvD7B-Pv51yQX4D8WXcLX8RFTm5CC8FtCidHwUJ2pfwm9sYM7GYMw5Kxdu6VBenaHD8sXA4HGJiyhafTK-wXTTVbbz0s4liOTuqs6JvwmNW8sUrHTLOrBEyj1o8jzVtKPxS_6wT4--qWKV4_MeWAxrzPGGXD7oXe0Ji9VPDnRr5aDX0_XVXvVzjvGUuxMJIsuqZbFF4qfxkVQyhF_RaSgC1n6TH-S716A03Na-IB9Q5bM5Sm)

Schema: 

![Untitled](Untitled%201.png)

# Activity UML Diagram

[https://documents.lucid.app/documents/c8d1e046-f90b-40b1-8130-ebce4165419a/pages/0_0?a=1389&x=-999&y=1153&w=821&h=2753&store=1&accept=image%2F*&auth=LCA%2041ab2769711b4c7537684f0c980053344332f5157dec17894a3f3959cbb6802e-ts%3D1710172173](https://documents.lucid.app/documents/c8d1e046-f90b-40b1-8130-ebce4165419a/pages/0_0?a=1389&x=-999&y=1153&w=821&h=2753&store=1&accept=image%2F*&auth=LCA%2041ab2769711b4c7537684f0c980053344332f5157dec17894a3f3959cbb6802e-ts%3D1710172173)

Class UML Diagram

[Diagramme class UML Epic Road Trip.drawio.pdf](Diagramme_class_UML_Epic_Road_Trip.drawio.pdf)

![Untitled](Untitled%202.png)

Graphic Model

[https://www.figma.com/file/WjqfVz5QMn99kxSm20Jw0M/Dashboard?type=design&node-id=0%3A1&mode=design&t=0N3ErT89j47wOoBK-1](https://www.figma.com/file/WjqfVz5QMn99kxSm20Jw0M/Dashboard?type=design&node-id=0%3A1&mode=design&t=0N3ErT89j47wOoBK-1)

![Untitled](Untitled%203.png)