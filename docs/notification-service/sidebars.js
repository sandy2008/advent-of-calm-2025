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
                'nodes/notification-api',
                'nodes/message-queue',
                'nodes/message-processor',
                'nodes/email-delivery',
                'nodes/sms-delivery',
                'nodes/message-store',
                'nodes/external-system',
                'nodes/identity-provider',
                'nodes/push-delivery'
            ],
        },
        {
            type: 'category',
            label: 'Relationships',
            items: [
                'relationships/api-to-queue',
                'relationships/queue-to-processor',
                'relationships/processor-to-email',
                'relationships/processor-to-sms',
                'relationships/processor-to-store',
                'relationships/external-to-api',
                'relationships/api-to-idp',
                'relationships/processor-to-push'
            ],
        },
        {
            type: 'category',
            label: 'Flows',
            items: [
                'flows/welcome-email-flow'
            ],
        }
    ]
};
