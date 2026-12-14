const profile = {
    "person": {
        "firstName": "Noel",
        "lastName": "Taylor",
        "role": "Graphic & Web Designer"
    },
    "about": [
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type. ",
        "It has survived not only five centuries, but the leap into electronic typesetting unchanged."
    ],
    "education": [
        {
            "school": "Stanford University",
            "degree": "Master Degree Graduate",
            "years": "2011 - 2013"
        },
        {
            "school": "University of Chicago",
            "degree": "Bachelor Degree Graduate",
            "years": "2007 - 2010"
        }
    ],
    "skills": [
        {
            "name": "Adobe Photoshop",
            "level": 4
        },
        {
            "name": "Adobe Illustrator",
            "level": 4
        },
        {
            "name": "Microsoft Word",
            "level": 4
        },
        {
            "name": "Microsoft Powerpoint",
            "level": 4
        },
        {
            "name": "HTML-S/CSS-3",
            "level": 4
        }
    ],
    "contact": [
        {
            "icon": "phone",
            "lines": [
                "+1-718-310-5588",
                "+1-313-381-8167"
            ]
        },
        {
            "icon": "web",
            "lines": [
                "www.yourwebsite.com",
                "yourinfo@email.com"
            ]
        },
        {
            "icon": "location",
            "lines": [
                "769 Prudence Street",
                "Lincoln Park, MI 48146"
            ]
        }
    ],
    "jobs": [
        {
            "title": "Web Designer",
            "company": "Creative Agency / Chicago",
            "years": "2020 -Present",
            "description": "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type."
        },
        {
            "title": "Graphic Designer",
            "company": "Creative Market / Chicago",
            "years": "2015 -2020",
            "description": "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type."
        },
        {
            "title": "Marketing Manager",
            "company": "Manufacturing Agency / NJ",
            "years": "2013 -2015",
            "description": "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type."
        }
    ],
    "references": [
        {
            "name": "Darwin B. Magana",
            "address": "2813 Shobe Lane Mancos, CO.",
            "phone": "Tel: +1-970-533-3393",
            "email": "Email: www.yourwebsite.com"
        },
        {
            "name": "Robert J. Belvin",
            "address": "2119 Fairfax Drive Newark, NJ.",
            "phone": "Tel: +1-908-987-5103",
            "email": "Email: www.yourwebsite.com"
        }
    ]
};

document.addEventListener('DOMContentLoaded', function () {
    bindButtons();
    showProfile(profile);
});
