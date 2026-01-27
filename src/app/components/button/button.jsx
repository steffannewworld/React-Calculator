const Button = ({title, cssClass, getTitle}) => {

    const classNames = `btn fn ${cssClass}` 
    const handleClick = ()=>{
        getTitle(title)
    }

  return (
   
      <button className={classNames} onClick={handleClick}>{title}</button>

     
  );
};

export default Button;
