from rest_framework import serializers
from .models import Partner, PartnerMetric


class PartnerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Partner
        fields = '__all__'
        read_only_fields = ('created_by', 'created_at', 'updated_at')

    def create(self, validated_data):
        validated_data['created_by'] = self.context['request'].user
        return super().create(validated_data)


class PartnerMetricSerializer(serializers.ModelSerializer):
    class Meta:
        model = PartnerMetric
        fields = '__all__'
        read_only_fields = ('recorded_at',)


class PartnerAverageMetricsSerializer(serializers.Serializer):
    partner_id = serializers.IntegerField(source='id')
    partner_name = serializers.CharField(source='name')
    average_performance = serializers.DecimalField(max_digits=5, decimal_places=2)
    average_engagement = serializers.DecimalField(max_digits=5, decimal_places=2)
    average_productivity = serializers.DecimalField(max_digits=5, decimal_places=2)
    average_satisfaction = serializers.DecimalField(max_digits=5, decimal_places=2)


class PartnerMonthlyAverageSerializer(serializers.Serializer):
    partner_id = serializers.IntegerField(source='partner.id')
    partner_name = serializers.CharField(source='partner.name')
    year = serializers.IntegerField()
    month = serializers.IntegerField()
    average_performance = serializers.DecimalField(max_digits=5, decimal_places=2, required=False)
    average_engagement = serializers.DecimalField(max_digits=5, decimal_places=2, required=False)
    average_productivity = serializers.DecimalField(max_digits=5, decimal_places=2, required=False)
    average_satisfaction = serializers.DecimalField(max_digits=5, decimal_places=2, required=False)

    def to_representation(self, instance):
        data = super().to_representation(instance)
        for field in ['average_performance', 'average_engagement', 'average_productivity', 'average_satisfaction']:
            if field not in data or data[field] is None:
                data[field] = None
        return data