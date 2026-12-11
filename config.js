/**
 * Proposal Site Configuration
 * Tailored for Ope
 */

const CONFIG = {
  // Names
  herName: "Ope",
  yourName: "Me",

  // Front Page Question
  question: "Ope, can I be your boyfriend?",
  yesButtonText: "Yes",
  noButtonText: "No",

  // Response when she clicks "No"
  noResponseText: "hmm omo nawa oo",
  noSubtext: "You know the right button to click.",

  // Top banner badge once she says yes
  celebrationBadge: "Ope said yes",
  celebrationTitle: "I am really glad you said yes my love",
  celebrationSubtitle: "A few of our memories and things I like about you",

  // Section 1: Photo Timeline
  timeline: [
    {
      id: "photo-1",
      image: "images/us.jpg",
      date: "The Both of Us",
      caption: "My favorite picture of the two of us.",
      tag: "Us"
    },
    {
      id: "photo-2",
      image: "images/ope.jpg",
      date: "My Favorite Picture of You",
      caption: "My favorite picture of you, just being yourself.",
      tag: "You"
    }
  ],

  // Section 2: "Things I Love About You"
  favoriteThings: [
    {
      number: "01",
      title: "Your laugh",
      description: "How easily you laugh, especially when we're joking around. It's impossible not to smile around you."
    },
    {
      number: "02",
      title: "How caring you are",
      description: "You genuinely pay attention to the people around you and notice the little things most people overlook."
    },
    {
      number: "03",
      title: "How you talk about things you love",
      description: "Whenever you get excited talking about something, you can talk non-stop and it's cute to watch."
    },
    {
      number: "04",
      title: "Your calm vibe",
      description: "No matter how crazy or stressful the day has been, talking to you always puts my mind at rest."
    },
    {
      number: "05",
      title: "Your sense of humor",
      description: "You actually get my humor and vibe, and we can just tease each other all day."
    },
    {
      number: "06",
      title: "Being comfortable around you",
      description: "I never have to pretend or force anything when I'm with you. Everything just flows naturally."
    }
  ],

  // Section 3: Playlist (Gabzy & Fireboy DML Love Songs)
  playlist: [
    {
      title: "Like I Do",
      artist: "Fireboy DML",
      duration: "0:30",
      audioUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/cb/a3/dd/cba3dd7e-e4a2-9ce7-38ab-51409640bb4e/mzaf_11843253337762537405.plus.aac.p.m4a",
      localFile: "",
      personalNote: "This song will always remind me of you."
    },
    {
      title: "4 Baby",
      artist: "Melvitto & Gabzy",
      duration: "0:30",
      audioUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ab/a5/ec/aba5ec7e-5869-b1c1-2932-1cb3e644b12e/mzaf_12631468125533418414.plus.aac.p.m4a",
      localFile: "",
      personalNote: "Every line in this song fits you."
    },
    {
      title: "So Much Sense",
      artist: "Gabzy & Fireboy DML",
      duration: "0:30",
      audioUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/bc/db/f3/bcdbf3bd-f6e5-9edd-3c86-d380ebb38d14/mzaf_17190688742817298402.plus.aac.p.m4a",
      localFile: "",
      personalNote: "Everything with you just makes sense."
    },
    {
      title: "Need You",
      artist: "Fireboy DML",
      duration: "0:30",
      audioUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e6/46/99/e6469978-4eae-6baf-3b69-ad41cdccf72d/mzaf_3121228828915664455.plus.aac.p.m4a",
      localFile: "",
      personalNote: "One of my favorites to listen to when I'm thinking about you."
    },
    {
      title: "Close To Me",
      artist: "Melvitto & Gabzy",
      duration: "0:30",
      audioUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b7/70/e9/b770e92b-39e2-5a98-8c20-074ebb72ee27/mzaf_3405883505217321146.plus.aac.p.m4a",
      localFile: "",
      personalNote: "Because I always want you close."
    },
    {
      title: "What If I Say",
      artist: "Fireboy DML",
      duration: "0:30",
      audioUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/0d/be/de/0dbede55-9cf0-5c03-7c21-959dbd173722/mzaf_1110824893590072637.plus.aac.p.m4a",
      localFile: "",
      personalNote: "Just listen to the chorus."
    }
  ],

  // Section 4: Special Memories
  memories: [
    {
      tag: "Memory #1",
      title: "Late night conversations that wouldn't end",
      story: "Both of us repeatedly saying 'okay I'm going to sleep now' only to keep talking for another forty-five minutes."
    },
    {
      tag: "Memory #2",
      title: "The night we kissed at trade fair",
      story: "Being there with you that night, the noise and crowd didn't even matter anymore. One of my favorite nights with you."
    },
    {
      tag: "Memory #3",
      title: "Our night walks",
      story: "Just walking, talking about anything and everything, and not wanting the walk to end."
    }
  ],

  // Section 5: Tiny "Reasons I Smile" List
  reasonsISmile: [
    {
      quote: "When you randomly text me.",
      note: "Puts an automatic smile on my face."
    },
    {
      quote: "Every single time my phone lights up and your name appears on the screen.",
      note: "Never fails."
    }
  ],

  // Section 6: A Note for You
  loveLetter: {
    heading: "A Note for You",
    greeting: "Hey Ope,",
    paragraphs: [
      "I wanted to do something a bit different to ask you, because you deserve more than just a casual text.",
      "Ever since we started talking, things have just felt so natural with you. From the late nights on the phone to our night walks and teasing each other, you've made my days so much better.",
      "I really like you, Ope, and I want us to make this official. I want to be there for you, spend more time together, and see where this takes us.",
      "Thank you for being you."
    ],
    signoff: "",
    signature: "Always,"
  },

  // Section 7: Our Next Date
  dateIdea: {
    tag: "Official First Date",
    title: "Dinner & Night Walk",
    location: "A nice quiet restaurant",
    time: "Whenever we meet, baby",
    details: "Good food, no rush at all, and just spending uninterrupted time together.",
    actionPrompt: "Are you coming with me?",
    actionButton: "Yes, I am"
  }
};
