import { createContext } from "react";

// Import images
import img1 from '../assests1/img1.jpg';
import img2 from '../assests1/img2.jpg';
import img3 from '../assests1/img3.jpg';
import img4 from '../assests1/img4.png';
import img5 from '../assests1/img5.png';
import img6 from '../assests1/img6.png';
import img7 from '../assests1/img7.png'

export const globalvar = createContext();

const Globalcontext = ({ children }) => {
  const Provider = globalvar.Provider;

  const img_service = [
    { image: img1, heading: "film productions" },
    { image: img2, heading: "branding" },
    { image: img3, heading: "art curations" },
  ];

  return (
    <Provider value={{ img_service, img4 ,img5,img6,img7}}>
      {children}
    </Provider>
  );
};

export default Globalcontext;
