const express = require("express");
const app = express();
const con = require("./config");
const cors = require("cors");
const bodyParser = require("body-parser");
const multer = require("multer");
const { generateToken, decodeToken } = require("./helpers/jwt.helper");

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("ImgUploads"));
const port = 8080;

app.get("/", (req, res) => {
  res.send("Hello World!");
});
app.listen(port, () => console.log(`Example app listening on port ${port}!`));

const FoodImgStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "ImgUploads/FoodImgUploads/");
  },
  filename: function (req, file, cb) {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});
const FoodImgUpload = multer({ storage: FoodImgStorage });

app.post("/login", (req, res) => {
  const { emailphone, password } = req.body;
  const query =
    "SELECT * FROM login_admin WHERE email_or_phone = ? AND password = ?";
  con.query(query, [emailphone, password], (err, result) => {
    if (err) {
      console.error("MySQL query error:", err);
      res.status(500).json({ error: "Internal Server Error" });
    } else {
      if (result.length > 0) {
        // res.send(true);
        const token = generateToken({
          sno: result.sno,
          email: result.email_or_phone,
          role: "admin",
        });
        res.json({
          success: true,
          message: "Login successful",
          username: result[0].admin_name,
          email: result[0].email_or_phone,
          token,
        });
      } else {
        res.json({ success: false, message: "Invalid credentials" });
      }
    }
  });
});

app.post("/signup", (req, res) => {
  const { name, emailphone, password } = req.body;
  const query = "SELECT * FROM customer WHERE email_or_phone = ?";
  con.query(query, [emailphone], (err, result) => {
    if (err) {
      console.error("MySQL query error:", err);
      res.status(500).json({ error: "Internal Server Error" });
    } else {
      if (result.length > 0) {
        res.send("user exists");
      } else {
        const query =
          "INSERT INTO customer (name, email_or_phone, password) VALUES ( ?, ?, ?)";
        con.query(query, [name, emailphone, password], (err, result) => {
          if (err) {
            console.error("MySQL query error:", err);
            res.status(500).json({ error: "Internal Server Error" });
          } else {
            console.log(result);
            res.send("record inserted successfully");
          }
        });
      }
    }
  });
});

//c

app.post("/addnewstaffdb", (req, res) => {
  const {
    name,
    emailaddress,
    password,
    contact,
    shift,
    role,
    dob,
    salary,
    address,
    gender,
  } = req.body;

  const query = "SELECT * FROM staff WHERE email = ? OR contact = ?";
  con.query(query, [emailaddress, contact], (err, result) => {
    if (err) {
      console.error("MySQL query error:", err);
      res.status(500).json({ error: "Internal Server Error" });
    } else {
      if (result.length > 0) {
        res.json({ success: false, message: "User Already Exists" });
      } else {
        const sql =
          "INSERT INTO STAFF (name,email,password,contact,shift,role,date_of_birth,salary,address,gender) VALUES (?,?,?,?,?,?,?,?,?,?)";
        con.query(
          sql,
          [
            name,
            emailaddress,
            password,
            contact,
            shift,
            role,
            dob,
            salary,
            address,
            gender,
          ],
          (err, result) => {
            if (err) {
              console.error("MySQL query error:", err);
              res.status(500).json({ error: "Internal Server Error" });
            } else {
              console.log(result);
              res.json({
                success: true,
                message: "Record Inserted Successfully",
                ress: result,
              });
            }
          }
        );
      }
    }
  });
});

app.post("/newitemstoinventory", (req, res) => {
  const { name, price, category, quantity, uom } = req.body;
  const query =
    "INSERT INTO inventory (name,price,category,quantity,unit_of_measure) VALUES (?,?,?,?,?)";
  con.query(query, [name, price, category, quantity, uom], (err, result) => {
    if (err) {
      console.error("MySQL query error:", err);
      res.status(500).json({ error: "Internal Server Error" });
    } else {
      res.json({
        success: true,
        message: "Item Inserted to Inventory Successfully",
        res: result,
      });
    }
  });
});

app.post("/updateItemsInInventory", (req, res) => {
  const { itemId, name, price, category, quantity, uom } = req.body;
  const query =
    "UPDATE inventory SET name = ?, price = ?, category = ?, quantity = ?, unit_of_measure = ? WHERE inventory.id = ?";
  con.query(
    query,
    [name, price, category, quantity, uom, itemId],
    (err, result) => {
      if (err) {
        console.error("MySQL query error:", err);
        res.status(500).json({ error: "Internal Server Error" });
      } else {
        res.json({ success: true, message: "Record updated successfully" });
      }
    }
  );
});

app.post("/addNewFoodItem", FoodImgUpload.single("file"), (req, res) => {
  const {
    foodItemName,
    foodItemCategory,
    foodItemDescription,
    foodItemPrice,
    foodItemAvailability,
  } = req.body.data;
  const { filename, path, size } = req.file;
  console.log("file came");
  console.log(req.file);
  const query =
    "INSERT INTO food_items (food_item_name,food_item_category,food_item_desc,food_item_price,food_item_availability,food_item_image_name,food_item_image_path,food_item_image_size_in_bytes) VALUES (?,?,?,?,?,?,?,?)";
  con.query(
    query,
    [
      foodItemName,
      foodItemCategory,
      foodItemDescription,
      foodItemPrice,
      foodItemAvailability,
      filename,
      path,
      size,
    ],
    (err, result) => {
      if (err) {
        console.error("MySQL query error:", err);
        console.log("error in query?");
        res.status(500).json({ error: "Internal Server Error here" });
      } else {
        res.json({ success: true, message: "Food Item Inserted Successfully" });
      }
    }
  );
});

app.post("/addReservationCustomer", (req, res) => {
  const { name, email, phone, date, time, guestNo } = req.body;
  const sql =
    "INSERT INTO reservations (customer_name,customer_email,customer_contact,date,time,number_of_guests) VALUES (?,?,?,?,?,?)";
  con.query(sql, [name, email, phone, date, time, guestNo], (err, result) => {
    if (err) {
      console.error("MySQL query error:", err);
      res.status(500).json({ error: "Internal Server Error" });
    } else {
      res.json({
        success: true,
        message: "Reservation request sent successfully!!",
      });
    }
  });
});

//R

app.get("/allReservations", (req, res) => {
  const query = "SELECT * FROM reservations";
  con.query(query, (err, result) => {
    if (err) {
      console.error("MySQL query error:", err);
      res.status(500).json({ error: "Internal Server Error" });
    } else {
      res.json({ result: result, length: result.length });
    }
  });
});

app.get("/allstaff", (req, res) => {
  const query = "SELECT * FROM staff";
  con.query(query, (err, result) => {
    if (err) {
      console.error("MySQL query error:", err);
      res.status(500).json({ error: "Internal Server Error" });
    } else {
      res.json(result);
    }
  });
});

app.get("/allinventoryitems", (req, res) => {
  const query = "SELECT * FROM inventory";
  con.query(query, (err, result) => {
    if (err) {
      console.error("MySQL query error:", err);
      res.status(500).json({ error: "Internal Server Error" });
    } else {
      res.send(result);
    }
  });
});

app.get("/getInventory/:itemId", (req, res) => {
  const itemId = req.params.itemId;

  const query = "SELECT * FROM inventory WHERE id = ?";
  con.query(query, [itemId], (err, result) => {
    if (err) {
      console.error("MySQL query error:", err);
      res.status(500).json({ error: "Internal Server Error" });
    } else {
      res.send(result);
    }
  });
});

app.delete("/deleteItemsInventory/:id", (req, res) => {
  const id = req.params.id;
  const query = "DELETE FROM inventory WHERE id = ?";
  con.query(query, [id], (err, result) => {
    if (err) {
      console.error("MySQL query error:", err);
      res.status(500).json({ error: "Internal Server Error" });
    } else {
      res.json({ success: true, message: "Record Deleted successfully" });
    }
  });
});

app.get("/getStaffById/:id", (req, res) => {
  const id = req.params.id;
  const query = "SELECT * FROM staff WHERE sno = ?";
  con.query(query, [id], (err, result) => {
    if (err) {
      console.error("MySQL query error:", err);
      res.status(500).json({ error: "Internal Server Error" });
    } else {
      res.json({
        success: true,
        message: "Record Displayed successfully",
        staffData: result,
      });
    }
  });
});

app.post("/updateStaff", (req, res) => {
  const {
    name,
    email,
    password,
    contact,
    shift,
    role,
    dob,
    salary,
    address,
    gender,
    staffId,
  } = req.body;
  console.log(staffId, "id heree");
  const query =
    "UPDATE staff SET name = ?, email = ?, password = ?, contact = ?, shift = ?, role = ?, date_of_birth = ?, salary = ?, address = ?, gender = ? WHERE sno = ?";
  con.query(
    query,
    [
      name,
      email,
      password,
      contact,
      shift,
      role,
      dob,
      salary,
      address,
      gender,
      staffId,
    ],
    (err, result) => {
      if (err) {
        console.error("MySQL query error:", err);
        res.status(500).json({ error: "Internal Server Error" });
      } else {
        res.json({ success: true, message: "Member Updated" });
      }
    }
  );
});

app.delete("/deleteStaffMember/:id", (req, res) => {
  const id = req.params.id;
  const query = "DELETE FROM staff WHERE sno = ?";
  con.query(query, [id], (err, result) => {
    if (err) {
      console.error("MySQL query error:", err);
      res.status(500).json({ error: "Internal Server Error" });
    } else {
      res.json({ success: true, message: "Member Deleted" });
    }
  });
});

app.get("/allMenuitems", (req, res) => {
  const query = "SELECT * FROM food_items";
  con.query(query, (err, result) => {
    if (err) {
      console.error("MySQL query error:", err);
      res.status(500).json({ error: "Internal Server Error" });
    } else {
      res.send(result);
    }
  });
});

app.get("/totalStaffMembers", (req, res) => {
  const query = "SELECT COUNT(*) FROM staff";
  con.query(query, (err, result) => {
    if (err) {
      console.error("MySQL query error:", err);
      res.status(500).json({ error: "Internal Server Error" });
    } else {
      res.send(result);
    }
  });
});

app.post("/addNewCustomer", (req, res) => {
  const { name, email, password, contact } = req.body;
  const checkCustomer = "SELECT * FROM customer WHERE email = ? OR contact = ?";
  con.query(checkCustomer, [email, contact], (err, result) => {
    if (err) {
      console.error("MySQL query error:", err);
      res.status(500).json({ error: "Internal Server Error" });
    } else {
      if (result.length === 0) {
        const insertUser =
          "INSERT INTO customer (name,email,contact,password) VALUES (?,?,?,?)";
        con.query(
          insertUser,
          [name, email, contact, password],
          (err, result) => {
            if (err) {
              console.error("MySQL query error:", err);
              res.status(500).json({ error: "Internal Server Error" });
            } else {
              const userData = "SELECT * FROM customer WHERE email = ?";
              con.query(userData, [email], (err, result) => {
                if (err) {
                  console.error("MySQL query error:", err);
                  res.status(500).json({ error: "Internal Server Error" });
                } else {
                  const token = generateToken({
                    sno: result.sno,
                    email: result.email,
                    role: "customer",
                  });
                  res.json({
                    success: true,
                    message: "user registered successfully",
                    usersData: result,
                    token,
                  });
                }
              });
            }
          }
        );
      } else {
        res.json({ success: false, message: "user already exists" });
      }
    }
  });
});

app.post("/customerLogin", (req, res) => {
  const { email, password } = req.body;
  const checkCustomer =
    "SELECT * FROM customer WHERE email = ? AND password = ?";
  con.query(checkCustomer, [email, password], (err, result) => {
    if (err) {
      console.error("MySQL query error:", err);
      res.status(500).json({ error: "Internal Server Error" });
    } else {
      console.log();
      if (result.length === 1) {
        const token = generateToken({
          sno: result.sno,
          email: result.email,
          role: "customer",
        });
        res.json({
          success: true,
          message: "user logged in successfully",
          usersData: result,
          token,
        });
      } else {
        res.json({ success: false, message: "user does not exist" });
      }
    }
  });
});

app.post("/submitFeedback", (req, res) => {
  const { userName, userEmail, feedback } = req.body;
  const query = "INSERT INTO feedbacks (name,email,feedback) VALUES (?,?,?)";
  con.query(query, [userName, userEmail, feedback], (err, response) => {
    if (err) {
      console.error("MySQL query error:", err);
      res.status(500).json({ error: "Internal Server Error" });
    } else {
      res.json({
        success: true,
        message: "feedback has been submitted successfully!",
      });
    }
  });
});

app.get("/allFeedbacks", (req, res) => {
  const query = "SELECT * FROM feedbacks";
  con.query(query, (err, result) => {
    if (err) {
      console.error("MySQL query error:", err);
      res.status(500).json({ error: "Internal Server Error" });
    } else {
      res.send(result);
    }
  });
});

app.get("/deleteAdmin/:email", (req, res) => {
  const email = req.params.email;
  const query = "DELETE FROM login_admin WHERE email_or_phone = ?";
  con.query(query, [email], (err, result) => {
    if (err) {
      console.error("MySQL query error:", err);
      res.status(500).json({ error: "Internal Server Error" });
    } else {
      res.json({
        success: true,
        message: "admin has been deleted successfully",
      });
    }
  });
});

app.get("/deleteFeedback/:id", (req, res) => {
  const id = req.params.id;
  const query = "DELETE FROM feedbacks WHERE id = ?";
  con.query(query, [id], (err, result) => {
    if (err) {
      console.error("MySQL query error:", err);
      res.status(500).json({ error: "Internal Server Error" });
    } else {
      res.json({
        success: true,
        message: "feedback has been deleted successfully",
      });
    }
  });
});

app.post("/sendFeedback", (req, res) => {
  const { customerName, adminName, email, reply } = req.body;
  const query =
    "INSERT INTO feedback_replies (admin_name,customer_name,customer_email,reply) VALUES (?,?,?,?)";
  con.query(query, [adminName, customerName, email, reply], (err, result) => {
    if (err) {
      console.error("MySQL query error:", err);
      res.status(500).json({ error: "Internal Server Error" });
    } else {
      res.json({
        success: true,
        message: "feedback has been sent successfully",
      });
    }
  });
});

app.get("/displayFeedbackReplies/:email",(req,res)=>{
  const email = req.params.email;
  console.log(email,"here");
  const query = "SELECT * FROM feedback_replies WHERE customer_email = ?";
  con.query(query, [email], (err, result) => {
    if (err) {
      console.error("MySQL query error:", err);
      res.status(500).json({ error: "Internal Server Error" });
    } else {
      res.json({
        success: true,
        userData:result,
      });
    }
  });
})