import {Globe, Package, TrendingUp, Mail, Phone, MapPin,} from 'lucide-react';
import coton from "./assets/coton.png";
import bateau from "./assets/port.jpg";


export const hero = 
    {
      h1title: "hero.h1title",
      description: "hero.description",
      span: "hero.span",
      bouton: "hero.bouton"
    };

export const services = { 
  h2title: "services.title",
  description: "services.description",

  donnee: [
    {
      icon: TrendingUp,
      title: "services.items.0.title",
      description: "services.items.0.description",
      bgColor: "from-blue-50 to-blue-100",
      iconBg: "bg-blue-600"
    },
    {
      icon: Package,
      title: "services.items.1.title",
      description: "services.items.1.description",
      bgColor: "from-green-50 to-green-100",
      iconBg: "bg-green-600"
    },
    {
      icon: Globe,
      title: "services.items.2.title",
      description: "services.items.2.description",
      bgColor: "from-purple-50 to-purple-100",
      iconBg: "bg-purple-600"
    }
  ]
};


 
export const products = {  
  h2title: "products.title",
  description: "products.description",

  donnee: [
    {
      image: coton,
      title: "products.items.0.title",
      description: "products.items.0.description",
      features: [
        "products.items.0.features.0",
        "products.items.0.features.1",
        "products.items.0.features.2"
      ],
      iconColor: "text-green-600"
    },
    {
      image: bateau,
      title: "products.items.1.title",
      description: "products.items.1.description",
      features: [
        "products.items.1.features.0",
        "products.items.1.features.1",
        "products.items.1.features.2"
      ],
      iconColor: "text-blue-600"
    }
  ]
};


  
  export const abouts = { 
    h2title: "about.title",
    desc1: "about.desc1",
    desc2: "about.desc2",

    expnum: "about.exp.num",
    exptitle: "about.exp.title",

    clientnum: "about.clients.num",
    clientitle: "about.clients.title",

    h3title: "about.values.title",

    donnee: [
      {
        title: "about.values.items.0.title",
        description: "about.values.items.0.description"
      },
      {
        title: "about.values.items.1.title",
        description: "about.values.items.1.description"
      },
      {
        title: "about.values.items.2.title",
        description: "about.values.items.2.description"
      }
    ]
  };


  
 export const contactInfo = { 
    h2title: "contact.title",
    h3title: "contact.title2",
    description: "contact.description",
    clickabletext: "contact.clickableText",

    labelname: "contact.labelname",
    placeholdername: "contact.placeholdername",
    labelEmail: "contact.labelEmail",
    placeholderemail: "contact.placeholderemail",
    labelSujet: "contact.labelSujet",
    placeholdereSujet: "contact.placeholdereSujet",
    labelMessage: "contact.labelMessage",
    placeholdereMessage: "contact.placeholdereMessage",
    btnreset: "contact.btnreset",
    btnsend: "contact.btnsend",
    toast: "contact.toast",
    
    donnee: [
      {
        icon: Mail,
        title: "contact.email.title",
        details: "contact.email.details",
        clickable: true
      },
      {
        icon: Phone,
        title: "contact.phone.title",
        details: "contact.phone.details",
        clickable: false
      },
      {
        icon: MapPin,
        title: "contact.location.title",
        details: "contact.location.details",
        clickable: false
      }
    ]
};

 export const footerSocones = { 
    name: "footerSocones.name",
    menu: "footerSocones.menu",
    description: "footerSocones.description",
    copyring: "footerSocones.copyring",
  
  };

 export const footerProduits = { 
    title: "footerProduits.title",
    li1title: "footerProduits.li1title",
    li2title: "footerProduits.li2title",
    li3title: "footerProduits.li3title",
    // li4title: "footerProduits.li4title",
  
  };

 export const footerActivity = { 
    title: "footerActivity.title",
    li1title: "footerActivity.li1title",
    li2title: "footerActivity.li2title",
    li3title: "footerActivity.li3title",
    li4title: "footerActivity.li4title",
  
  };

 export const footerEntreprise = { 
    title: "footerEntreprise.title",
    li1title: "footerEntreprise.li1title",
    li2title: "footerEntreprise.li2title",
    li3title: "footerEntreprise.li3title",
    li4title: "footerEntreprise.li4title",
  
  };