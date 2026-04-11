package edu.cit.sarraga.jccr.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import edu.cit.sarraga.jccr.entity.CarReport;
import edu.cit.sarraga.jccr.entity.ReportStatus;

@Repository
public interface CarReportRepository extends JpaRepository<CarReport, Long> {
    List<CarReport> findByListingId(Long listingId);

    List<CarReport> findByStatus(ReportStatus status);

    List<CarReport> findByReporterId(Long reporterId);
}
