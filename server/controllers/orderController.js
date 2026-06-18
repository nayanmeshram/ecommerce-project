import db from "../db/db.js";


export const placeOrder = async (req, res) => {
    const { items, totalAmount } = req.body;

    const userId = req.user.id;

const orderSql =  "INSERT INTO orders (user_id,total_amount) VALUES (?,?)";

db.query(orderSql, [userId, totalAmount], (err, result) => {

    if (err) {
        return res.status(500).json(err);
    }

    const orderId = result.insertId;

    items.forEach((item) => {

        const itemSql =  `
          INSERT INTO order_items
          (order_id,product_id,quantity,price)
          VALUES (?,?,?,?)
        `;


        db.query(
          itemSql,
          [
            orderId,
            item.id,
            item.quantity,
            item.price,
          ]
        );
    })
         res.status(201).json({
        message:
          "Order Placed Successfully",
      });

});

};


export const getMyOrders = (req, res) => {
  const userId = req.user.id;

  const sql = `SELECT * From orders 
  where user_id = ?
  ORDER BY created_at DESC
  `;

  db.query(sql, [userId],(err, result) => {
    if (err) {
      return res.status(500).json(err);
    }
    res.status(200).json(result);
  });
};


export const getAllOrders = (req, res) => {
   const sql =  `
    SELECT
      orders.*,
      users.name,
      users.email
    FROM orders
    JOIN users
    ON orders.user_id = users.id
    ORDER BY orders.created_at DESC
  `;

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.status(200).json(result);
  });

}

export const updateOrderStatus = (
  req,
  res
) => {

  const { status } =
    req.body;

  const { id } =
    req.params;

  const sql = `
    UPDATE orders
    SET status = ?
    WHERE id = ?
  `;

  db.query(
    sql,
    [status, id],
    (err, result) => {

      if (err) {
        return res
          .status(500)
          .json(err);
      }

      res.json({
        message:
          "Status Updated",
      });

    }
  );

};

