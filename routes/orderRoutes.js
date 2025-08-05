const express = require('express');
const router = express.Router();
  const controller = require('../controllers/orderController')

router.get('/shipped', controller.getShippedOrders);
  router.put('/update-amount/:order_id', controller.updateTotalAmount);
router.delete('/delete/:order_id', controller.deleteOrder);
router.get('/customer/:name', controller.getByCustomerName);
   router.put('/update-status/:order_id', controller.updateOrderStatus);
  router.get('/high-value', controller.getHighValueOrders)
module.exports = router