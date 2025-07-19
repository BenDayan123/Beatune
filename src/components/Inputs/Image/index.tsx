import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { MdOutlineImageSearch, MdImage } from "react-icons/md";

import "./style.scss";

type Props = {
  input: React.DetailedHTMLProps<
    React.InputHTMLAttributes<HTMLInputElement>,
    HTMLInputElement
  >;
  state: [File, React.Dispatch<React.SetStateAction<File>>];
  defaultImage: string;
};

export const ImageInput: React.FC<Props> = ({ input, state }) => {
  const [image, setImage] = state;

  const onImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setImage(e.target.files[0] || null);
    }
  };

  const fileUrl = useMemo(() => {
    return image && image.size !== 0 ? URL.createObjectURL(image) : false;
  }, [image]);

  return (
    <motion.div
      className="image-input-container"
      style={{ backgroundImage: `url(${fileUrl})` }}
      whileTap={{ scale: 0.9 }}
    >
      <input {...input} type="file" accept="image/*" onChange={onImageChange} />
      {!fileUrl && (
        <div className="default-icon">
          <MdImage size={60} />
        </div>
      )}
      <div className="circle-icon">
        <MdOutlineImageSearch size={25} />
      </div>
      {/* <MdEdit size={60} className="icon-hover" /> */}
    </motion.div>
  );
};
