module.exports = {
    docs: [
        {
            type: 'doc',
            id: 'index',
            label: 'Home',
        },
        {
            type: 'category',
            label: 'Nodes',
            items: [
                'nodes/ecommerce-platform',
                'nodes/customer',
                'nodes/admin',
                'nodes/api-gateway',
                'nodes/order-service',
                'nodes/inventory-service',
                'nodes/payment-service',
                'nodes/order-db',
                'nodes/inventory-db'
            ],
        },
        {
            type: 'category',
            label: 'Relationships',
            items: [
                'relationships/customer-interacts-api-gateway',
                'relationships/admin-interacts-api-gateway',
                'relationships/api-gateway-connects-order-service',
                'relationships/api-gateway-connects-inventory-service',
                'relationships/order-service-connects-order-db',
                'relationships/order-service-connects-payment-service',
                'relationships/inventory-service-connects-inventory-db',
                'relationships/ecommerce-platform-composed-of-core-services'
            ],
        },
        {
            type: 'category',
            label: 'Flows',
            items: [
                'flows/order-processing-flow',
                'flows/inventory-check-flow'
            ],
        }
    ]
};
