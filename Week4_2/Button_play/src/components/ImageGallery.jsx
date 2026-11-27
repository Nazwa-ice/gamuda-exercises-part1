import { useState } from "react";

function ImageGallery() {
  const [pic, setPic] = useState([
    {
      id: 1,
      title: "Maya",
      src: "https://upload.wikimedia.org/wikipedia/commons/0/02/Sea_Otter_%28Enhydra_lutris%29_%2825169790524%29_crop.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
      alt: "Chilling in the sea",
    },
    {
      id: 2,
      title: "Chimmy",
      src: "https://www.countryandhome.co.uk/blog-admin/wp-content/uploads/2024/08/shutterstock_2449892345-scaled.jpg",
      alt: "Pose for the social media",
    },
    {
      id: 3,
      title: "Bolt",
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJYzLmC9QMZ3xkpg4YtpKADySpfAztrGZ4QDnr3gGAzEAp8-p0Nivn7oI&s=10",
      alt: "With rocky",
    },
  ]);

  // const [isHovered,setIsHovered]=useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isSpaceBar, setIsSpaceBar] = useState(false);
  const [isEscape, setIsEscape] = useState(false);
  const [isLeftClick, setIsLeftClick] = useState(false);
  const [isRightClick, setIsRightClick] = useState(false);

  const handleClick = () => {
    setIsPressed(true);
  };
  const handleSpaceBar = () => {
    setIsSpaceBar(true);
  };

  const handleEscape = () => {
    setIsEscape(true);
  };

  const handleLeftClick = () => {
    setIsLeftClick(true);
    setIsRightClick(false);
  };

  const handleRightClick = () => {
    setIsRightClick(true);
    setIsLeftClick(false);
  };

  const buttonStyle = {
    padding: "10px 20px",
    backgroundColor: isPressed ? "#0056b3" : isEscape ? "#0069d9" : "#007bff",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    transform: isPressed ? "scale(0.95)" : "scale(1)",
    transition: "all 0.1s ease",
  };

  return (
    <div>
      <button
        style={buttonStyle}
        onClick={handleClick}
        onSpaceBar={handleSpaceBar}
        onEscape={handleEscape}
        onLeftClick={handleLeftClick}
        onRightClick={handleRightClick}
      >
         Click me!
      </button>
      {/* <p>Status:{isPressed ? "Pressed" : isHovered ? "Hovered" : "Normal"}</p> */}
    </div>
  );
}export default ImageGallery;
