# Docs
  
  ```typescript
  return (
    <>
      {modalIsOpen && (
        // Maybe I could have the shifts object put into here:
        <SwiperModal
          setIsOpen={setModalIsOpen}
          isOpen={modalIsOpen}
          closeModal={closeModal}
          selectedSwiperInfo={selectedSwiperInfo}
          employeeName={selectedEmployeeName}
          employeeID={selectedEmployeeID}
          selectedDate={selectedDate}
          workTimeForEmployee={workTimeForEmployee}
          setWorkTimeForEmployee={setWorkTimeForEmployee}
        />
      )}

```

We see it in initialRoutes stuff the Routes type.

So I guess when its iterating to create the slides that is when we should insert the shifts slots.

We don't see the type Routes in get-work-time GET request.
