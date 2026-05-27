package edu.cit.sarraga.jccr.auth.domain;

import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;

@Converter(autoApply = false)
public class RoleConverter implements AttributeConverter<Role, String> {

    @Override
    public String convertToDatabaseColumn(Role attribute) {
        if (attribute == null) return null;
        return switch (attribute) {
            case ADMINISTRATOR -> "ADMIN";
            case CAR_OWNER -> "OWNER";
            case CUSTOMER -> "RENTER";
        };
    }

    @Override
    public Role convertToEntityAttribute(String dbData) {
        if (dbData == null) return null;
        String norm = dbData.trim().toUpperCase();
        // Accept multiple DB representations (legacy and normalized)
        if (norm.equals("ADMIN") || norm.equals("ADMINISTRATOR")) return Role.ADMINISTRATOR;
        if (norm.equals("OWNER") || norm.equals("CAR_OWNER") || norm.equals("CAROWNER")) return Role.CAR_OWNER;
        if (norm.equals("RENTER") || norm.equals("CUSTOMER")) return Role.CUSTOMER;
        // Fallbacks: contain checks
        if (norm.contains("ADMIN")) return Role.ADMINISTRATOR;
        if (norm.contains("OWNER") || norm.contains("CAR")) return Role.CAR_OWNER;
        if (norm.contains("RENT") || norm.contains("CUSTOM")) return Role.CUSTOMER;

        throw new IllegalArgumentException("Unknown role value: " + dbData);
    }
}
