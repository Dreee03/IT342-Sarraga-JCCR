package edu.cit.sarraga.jccr.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import edu.cit.sarraga.jccr.entity.DriverLicense;
import edu.cit.sarraga.jccr.entity.User;

@Repository
public interface DriverLicenseRepository extends JpaRepository<DriverLicense, Long> {
    Optional<DriverLicense> findByUser(User user);

    Optional<DriverLicense> findByLicenseNumber(String licenseNumber);

    List<DriverLicense> findByVerified(Boolean verified);
}
