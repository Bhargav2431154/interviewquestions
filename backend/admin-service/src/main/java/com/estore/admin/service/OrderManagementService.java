package com.estore.admin.service;

import com.estore.admin.dto.OrderStatusUpdateDto;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cloud.client.ServiceInstance;
import org.springframework.cloud.client.discovery.DiscoveryClient;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.List;

@Service
public class OrderManagementService {
    
    @Autowired
    private DiscoveryClient discoveryClient;
    
    @Autowired
    private RestTemplate restTemplate;

    public Object getAllOrders() {
        String orderServiceUrl = getServiceUrl("order-service");
        return restTemplate.getForObject(orderServiceUrl + "/api/orders/all", Object.class);
    }

    public Object getOrderById(String orderId) {
        String orderServiceUrl = getServiceUrl("order-service");
        return restTemplate.getForObject(orderServiceUrl + "/api/orders/" + orderId, Object.class);
    }

    public Object getUserOrders(Long userId) {
        String orderServiceUrl = getServiceUrl("order-service");
        return restTemplate.getForObject(orderServiceUrl + "/api/orders/user/" + userId, Object.class);
    }

    public Object updateOrderStatus(OrderStatusUpdateDto updateDto) {
        String orderServiceUrl = getServiceUrl("order-service");
        
        String url = orderServiceUrl + "/api/orders/" + updateDto.getOrderId() + "/status?status=" + updateDto.getStatus();
        
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<String> request = new HttpEntity<>(headers);
        
        return restTemplate.exchange(url, HttpMethod.PUT, request, Object.class).getBody();
    }

    private String getServiceUrl(String serviceName) {
        List<ServiceInstance> instances = discoveryClient.getInstances(serviceName);
        if (instances.isEmpty()) {
            throw new RuntimeException("No instances of " + serviceName + " available");
        }
        ServiceInstance instance = instances.get(0);
        return "http://" + instance.getHost() + ":" + instance.getPort();
    }
}