import React from "react";

const Product = ({elm :{title,category,price,description,image  }}) => {
  return (
    <>
      <div className="col-md-6">
        
        <div className="row g-0 border rounded overflow-hidden flex-md-row mb-4 shadow-sm h-md-250 position-relative">
          
          <div className="col-md-8 p-4 d-flex flex-column position-static">
            
            <strong className="d-inline-block mb-2 text-primary-emphasis">
              {category}
            </strong>
            <h3 className="mb-0">{title}</h3>
            <div className="mb-1 text-body-secondary">{price}</div>
            <p className="card-text mb-auto text-truncate">
              {description}
            </p>
            <a href="#" className="icon-link gap-1 icon-link-hover stretched-link">
              Continue reading
             
            </a>
          </div>
          <div className="col-md-4 ">
            
          <img src={image} alt="" className="bd-placeholder-img "
              height="250"/>
          </div>
        </div>
      </div>
    </>
  );
};

export default Product;
