import { useEffect, useState } from "react";
// import Modal from "./modal";

export default function ImageContainer() {

    const [images, setImages] = useState(() => {
        const savedImges = localStorage.getItem("my-gallery-image");
        return savedImges ? JSON.parse(savedImges) : [];
    });


    useEffect(() => {
        localStorage.setItem("my-gallery-image", JSON.stringify(images))
    }, [images])

    const addNewImages = () => {
        const imagNum = 10;
        const newImage = [];

        for (let i = 0; i < imagNum; i++) {
          newImage.push({
            id: Date.now() + i,
            src: `https://picsum.photos/300?random=${Math.floor(Math.random() * 2000)}`
          })
        }

        setImages([...images, ...newImage])
    }
    return(
        <div>
            <button
                className="font-medium text-gray-800 bg-[#B7BDF7] py-3 px-6 rounded mt-5"
                onClick={addNewImages}>Add Images</button>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">
                {images.map((image) => (
                    <img 
                        className="w-full rounded" 
                        key={image.id} 
                        src={image.src}  
                        alt="random"
                        onClick={() => selectedImg()}
                    />
                ))}
            </div>
        </div>
    );
}