import React from 'react';
import { motion } from 'framer-motion';

const MenuSection = () => {
  // const menuCategories = [
  //   {
  //     title: "Suggestions d'entrées",
  //     items: [
  //         {
  //           name: "Assiette italienne",
  //           description: "Cuisine italienne",
  //           price: "-€",
  //           image: "https://i.postimg.cc/15XK5XCK/Assiette-italienne.jpg"
  //         },
  //       {
  //        name: "Rossini",
  //         description: "Jambon, melon salade (en saison)",
  //         price: "-€",
  //         image: "https://i.postimg.cc/Y0hmkGr2/Rossini.jpg"
  //       },
  //       {
  //         name: "Trio de mer",
  //         description: "6 pièces",
  //         price: "- €",
  //         image: "https://i.postimg.cc/xjhXMdj7/Trio-de-mer.jpg"
  //       },
  //       {
  //         name: "Croquette de crevettes grises",
  //         description: "Croquette de crevettes grises, salade",
  //         price: "8€"
  //       },
  //       {
  //         name: "Croquette de fromage",
  //         description: "Croquette de fromage, salade",
  //         price: "9€",
  //         image: "https://horizons-cdn.hostinger.com/5cdf2d16-99e2-4e94-ab1d-750758a16d09/e90ba7bb8cafda34e982aa1cb1065a62.png"
  //       },
  //       {
  //         name: "Tomate crevettes grises",
  //         description: "1 Tomate crevettes grises, salade (en saison)",
  //         price: "8€",
  //         image: "https://horizons-cdn.hostinger.com/5cdf2d16-99e2-4e94-ab1d-750758a16d09/3aca771175412fded25451da415979d5.png"
  //       },
  //       {
  //         name: "Tomate Mozzarella di bufala, jambon, melon",
  //         description: "Tomate Mozzarella di bufala, jambon, melon salade (en saison)",
  //         price: "23€"
  //       },
  //       {
  //         name: "Carpaccio de bœuf",
  //         description: "Carpaccio de bœuf, copeaux de parmesan, porto et salade",
  //         price: "16€",
  //         image: "https://horizons-cdn.hostinger.com/5cdf2d16-99e2-4e94-ab1d-750758a16d09/e588ba4634b6f6524c950bfe1ba6ed51.png"
  //       },
  //       {
  //         name: "Pâté au burrata",
  //         description: "Pâté au burrat",
  //         price: "-€",
  //         image: "https://i.postimg.cc/mrfkqp1m/Pate-au-burrata.jpg"
  //       }
  //     ]
  //   },
  //   {
  //     title: "Nos assiettes de saison",
  //     items: [
  //       {
  //         name: "Assiette du pêcheur",
  //         description: "Tomate crevettes grises, 1 pêche au thon, saumon fumé",
  //         price: "18€"
  //       },
  //       {
  //         name: "Assiette Italienne",
  //         description: "Tomate Mozzarella di bufala, jambon, melon",
  //         price: "23€"
  //       },
  //       {
  //         name: "Assiette Terre - Mer",
  //         description: "1 pêche au thon, jambon melon",
  //         price: "18€"
  //       },
  //       {
  //         name: "Pêches au thon",
  //         description: "2 pièces",
  //         price: "17€"
  //       }
  //     ]
  //   },
  //   {
  //     title: "Plats principaux",
  //     items: [
  //       {
  //         name: "Filet de bœuf grillé, légumes de saison",
  //         description: "",
  //         price: "32€",
  //         image: "https://horizons-cdn.hostinger.com/5cdf2d16-99e2-4e94-ab1d-750758a16d09/17d9be80a699b30340b2d8d9307fb21b.png"
  //       },
  //       {
  //         name: "Poisson frais du marché, sauce beurre blanc",
  //         description: "",
  //         price: "28€"
  //       }
  //     ]
  //   },
  //   {
  //     title: "Nos desserts",
  //     items: [
  //       {
  //         name: "Desserts maison",
  //         description: "Sélection de desserts préparés par notre chef pâtissier",
  //         price: "8€"
  //       }
  //     ]
  //   }
  // ];

const menuCategories = [
    { 
      title: "Suggestions d'entrées",
      items: [
        {
          name: "Fois gras fait maison chutney et pain d épices",
          description: "Tranche généreuse de foie gras de canard maison, accompagnée d'un chutney de saison (figue ou abricot) et de pain d'épices toasté.",
          price: " - €", // Prix pour une entrée de luxe
          image: "https://i.postimg.cc/ZYwrgNPv/Fois-gras.jpg" 
        },
        {
          name: "Gravlax fait maison crème cheese et toste",
          description: "Fines tranches de saumon mariné (gravlax) par nos soins, servi avec une crème onctueuse à l'aneth et des toasts croustillants.",
          price: " - €",
          image: "https://i.postimg.cc/zXfkX7Xm/Gravlax.jpg" 
        },
        {
          name: "Jambon melon",
          description: "Un classique estival : tranches de melon frais et juteux mariées au jambon de pays ou jambon cru italien de qualité.",
          price: " - €",
          image: "https://i.postimg.cc/vZN2djrR/Jambon-melon.jpg"
        },
        {
          name: "Homard",
          description: " Homard bleu entier ou décortiqué, servi froid en salade ou chaud .",
          price: " - €",
          image: "https://i.postimg.cc/8Cw8WwW6/Homard.jpg"
        },
        {
          name: "Pâté au burrata",
          description: "Notre pâté du moment, servi avec une onctueuse burrata fraîche pour une touche de crémeux.",
          price: " - €",
          image: "https://i.postimg.cc/mrfkqp1m/Pâté_au_burrata.jpg" 
        }
      ]
    },
    {
      title: "Nos assiettes de saison",
      items: [
        {
          name: "Trio de mer",
          description: "Sélection de trois produits de la mer froids : saumon fumé, crevettes et un poisson mariné du jour.",
          price: " - €",
          image: "https://i.postimg.cc/xjhXMdj7/Trio-de-mer.jpg"
        },
        {
          name: "Assiette terre et mer (jambon melon et pâte de thon)",
          description: "Un mélange frais et gourmand : jambon cru, melon de saison et une préparation maison de thon (pâte ou rillette).",
          price: " - €",
          image: "https://i.postimg.cc/cJG9H3bv/assiette-terre-mer.jpg"
        },
        {
          name: "Assiette italienne",
          description: "Assortiment de charcuteries et fromages italiens : Prosciutto, Mortadelle, Coppa, Parmesan et Mozzarella.",
          price: " - €",
          image: "https://i.postimg.cc/15XK5XCK/Assiette-italienne.jpg"
        }
      ]
    },
    {
      title: "Plats principaux",
      items: [
        {
          name: "Couscous au viande",
          description: "Couscous traditionnel servi avec légumes et une sélection de viandes (poulet, merguez, agneau).",
          price: " - €",
          image: "https://i.postimg.cc/632XXn2n/Couscous.jpg" 
        },
        {
          name: "Gambas sauce a l ail",
          description: "Grosses gambas poêlées, arrosées d'une délicieuse sauce à l'ail et persil, servies avec riz et légumes de saison.",
          price: " - €",
          image: "https://i.postimg.cc/vmDRrfzF/Gambas.jpg" 
        },
        {
          name: "Couscous carre d agneau",
          description: "Couscous royal accompagné d'un carré d'agneau rôti (ou braisé) pour une saveur riche et fondante.",
          price: " - €", // Plus cher qu'un couscous classique
          image: "https://i.postimg.cc/KjbxD4jt/colombo-lamb.jpg" 
        },
        {
          name: "Rossini",
          description: "Tournedos de bœuf de qualité, surmonté d'une tranche de foie gras poêlé et nappé d'une sauce à base de truffe ou de Madère.",
          price: " - €", // Plat très haut de gamme
          image: "https://i.postimg.cc/Y0hmkGr2/Rossini.jpg"
        }
      ]
    },
    {
      title: "Nos desserts",
      items: [
        {
          name: "Tartare tatin", // Renommé 'Tarte Tatin' par correction, mais gardé le nom initial pour référence
          description: "La célèbre tarte aux pommes caramélisées, renversée, servie tiède avec une boule de glace vanille.",
          price: " - €",
          image: "https://i.postimg.cc/BvZSdjB7/Tartare-tatin.jpg" 
        }
      ]
    }
];


  return (
    <section id="menu" className="py-20 lg:py-32 bg-gradient-to-b from-[#0a0a0a] to-[#1a1a1a]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-cinzel text-4xl md:text-5xl lg:text-6xl font-bold text-[#d4af37] mb-4">
            Notre Carte
          </h2>
          <div className="w-24 h-1 bg-[#d4af37] mx-auto mb-6"></div>
          <p className="font-montserrat text-lg text-[#F5F5DC]/80 max-w-2xl mx-auto">
            Découvrez notre sélection de plats raffinés, préparés avec les meilleurs ingrédients
          </p>
        </motion.div>

        {menuCategories.map((category, categoryIndex) => (
          <motion.div
            key={categoryIndex}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: categoryIndex * 0.1 }}
            className="mb-20 last:mb-0"
          >
            <h3 className="font-cinzel text-3xl md:text-4xl font-semibold text-[#d4af37] text-center mb-12">
              {category.title}
            </h3>
            <div className="w-16 h-0.5 bg-[#d4af37] mx-auto mb-12"></div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {category.items.map((item, itemIndex) => (
                <motion.div
                  key={itemIndex}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: itemIndex * 0.05 }}
                  whileHover={{ y: -5 }}
                  className="bg-[#1a1a1a]/50 border border-[#d4af37]/20 rounded-lg overflow-hidden hover:border-[#d4af37]/50 transition-all duration-300"
                >
                  {item.image && (
                    <div className="h-48 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <h4 className="font-cinzel text-xl font-semibold text-[#d4af37] mb-2">
                      {item.name}
                    </h4>
                    {item.description && (
                      <p className="font-montserrat text-sm text-[#F5F5DC]/70 mb-4 leading-relaxed">
                        {item.description}
                      </p>
                    )}
                    <p className="font-montserrat text-lg font-semibold text-[#d4af37]">
                      {item.price}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default MenuSection;