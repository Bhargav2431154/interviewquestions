package com.estore.admin.controller;

import com.estore.admin.dto.OrderStatusUpdateDto;
import com.estore.admin.service.OrderManagementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/orders")
public class AdminOrderController {
    
    @Autowired
    private OrderManagementService orderManagementService;

    @GetMapping("/all")
    public ResponseEntity<Object> getAllOrders() {
        try {
            Object orders = orderManagementService.getAllOrders();
            return ResponseEntity.ok(orders);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/{orderId}")
    public ResponseEntity<Object> getOrderById(@PathVariable String orderId) {
        try {
            Object order = orderManagementService.getOrderById(orderId);
            return ResponseEntity.ok(order);
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<Object> getUserOrders(@PathVariable Long userId) {
        try {
            Object orders = orderManagementService.getUserOrders(userId);
            return ResponseEntity.ok(orders);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PutMapping("/update-status")
    public ResponseEntity<Object> updateOrderStatus(@RequestBody OrderStatusUpdateDto updateDto) {
        try {
            Object result = orderManagementService.updateOrderStatus(updateDto);
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/health")
    public ResponseEntity<String> health() {
        return ResponseEntity.ok("Admin Order Management Service is running");
    }
}