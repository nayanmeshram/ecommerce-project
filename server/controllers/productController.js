import db from "../db/db.js";

export const addProduct = (req, res) => {
    console.log(req.body);

    try {
        
        const {
        title,
        description,
        price,
        image,
        category,
    } = req.body;

    const sql = 
      "INSERT INTO products (title, description, price, image, category) VALUES (?, ?, ?, ?, ?)";


      db.query(
        sql,
        [
            title,
            description,
            price,
            image,
            category,
        ],
        ( err, result) => {
          if (err) {
            return res.status(500).json(err);
          }

          res.status(201).json({  
            message: "Product Added Successfully",
          });
        }
      );
    } catch (error) {
      res.status(500).json(error);
    }
};


// get all products


export const getProducts = (req, res) => {
   try {
    const sql = "SELECT * FROM products";

    db.query(sql, (err, result) => {
      if (err) {
        return res.status(500).json(err)
      }

      res.status(200).json(result);
    });


   } catch (error) {
    res.status(500).json(error);
   }
};


// get single product

export const getSingleProduct = (req, res) => {
  try {
    const { id } = req.params;
    
    const sql = "SELECT * FROM products WHERE id = ?";

    db.query(sql, [id], (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }
      res.status(200).json(result[0]);
    });
  } catch (error) {
    res.status(500).json(error);
  }
};


// update product
export const updateProduct = (req, res) => {
  try {
    const { id } = req.params;

    const {
      title,
      description,
      price,
      image,
      category,
    } = req.body;

    const sql = "UPDATE products SET title=?, description=?, price=?, image=?, category=? WHERE id=?";

    db.query(
      sql,
      [
        title,
        description,
        price,
        image,
        category,
        id,
      ],
      (err, result) => {

        if (err) {
          return res.status(500).json(err);
        }

        res.status(200).json({
          message: "Product Updated",
        });
      }
    );
  } catch (error) {
    res.status(500).json(error);
  }
};


// delete product

export const deleteProduct = (req, res) => {
  try {
    const { id } = req.params;

    const sql = "DELETE FROM products WHERE id=?";

    db.query(sql, [id], (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }
        res.status(200).json({
          message: "Product Deleted",
        });

    });
  } catch (error) {
    res.status(500).json(error);
    }
  };





