import sareeImg from "../assets/saree.jpg";
import lehenga from "../assets/lehenga.png";
import kurti from "../assets/kurti.png";
import gown from "../assets/gown.png";
import suits from "../assets/suits.png";


// Product catalog (images replaced with your local saved image for now)
export const productCatalog = [
  {
    name: "Maroon Silk Drape Saree",
    price: 12500,
    category: "Sarees",
    image: gown,
    description:
      "Rich maroon silk with subtle zari border. Perfect for weddings and festive occasions. Includes unstitched blouse fabric."
  },
  {
    name: "Pastel Block-Print Cotton Kurti",
    price: 1890,
    category: "Kurtis",
    image: kurti,
    description:
      "Breathable cotton with hand block prints. Comfortable for daily wear; pairs with leggings or palazzos."
  },
  {
    name: "Rose Gold Embroidered Lehenga Set",
    price: 18500,
    category: "Lehengas",
    image: lehenga,
    description:
      "Heavy embroidery on skirt and dupatta with matching choli. Ideal for receptions and sangeet nights."
  },
  {
    name: "Ivory Floral Anarkali Suit",
    price: 4500,
    category: "Suits",
    image: suits,
    description:
      "Floor-length anarkali with floral motifs, includes dupatta and churidar. Elegant for parties and pujas."
  },
  {
    name: "Satin Party Gown",
    price: 6900,
    category: "Gowns",
    image: gown,
    description:
      "Flowing silhouette with a refined drape. Suitable for cocktail evenings and formal celebrations."
  },
  {
    name: "Silk Brocade Blouse (Unstitched)",
    price: 2500,
    category: "Blouses",
    image: sareeImg,
    description:
      "Premium silk brocade blouse material—get it tailored to your saree. Includes extra margin for adjustments."
  },
  {
    name: "Printed Palazzo & Kurti Co-ord",
    price: 2200,
    category: "Indo-Western",
    image: sareeImg,
    description:
      "Coordinated set with relaxed palazzo pants and matching tunic. Easy Indo-western look for brunches and outings."
  },
  {
    name: "Net Embellished Dupatta",
    price: 5500,
    category: "Dupattas",
    image: sareeImg,
    description:
      "Sheer net dupatta with sequin and thread work. Layer over lehenga or suit sets for an instant festive upgrade."
  }
];

// If backend product doesn't match by name, fall back to matching by category so images stay consistent.
export function enrichProduct(product) {
  if (!product) return product;

  const matchByName = productCatalog.find((p) => p.name === product.name);
  if (matchByName) {
    return {
      ...product,
      name: matchByName.name,
      category: matchByName.category,
      image: matchByName.image,
      description: product.description || matchByName.description || ""
    };
  }

  const matchByCategory = productCatalog.find((p) => p.category === product.category);
  if (matchByCategory) {
    return {
      ...product,
      image: matchByCategory.image,
      description: product.description || matchByCategory.description || ""
    };
  }

  return {
    ...product,
    description: product.description || ""
  };
}
