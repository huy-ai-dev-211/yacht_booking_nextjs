# Dev Docs

Sun 05 May 2024 02:41:06 PM CDT

```typescript
      {modalIsOpen && (
        //  I could have workTimeTop up here and then just watch for
        //  a change in workTimeEmployee and then just change the whole of
        //  work time top.
        <StandardModal
          setIsOpen={setModalIsOpen}
          isOpen={modalIsOpen}
          closeModal={closeModal}
        />
      )}
```

 After I just do vacant spots I need to have a UI thing where you can't toggle it and there is
 another modal popup to the right so the user can learn who is doing that shift.

In order to do vacant spots and not override the whole object I'm going to need to
load in the information from the other users into the current user's area.
<!-- I should link to the code which I am talking about in GitHub because I have no idea what I'm talking about here. -->

```typescript
        {/* If there is a user who has earlyMorning disable it 
        and put a modal button to the right. */}
        <p>Employee: {getEmployeeIDForShift(workTimeForEmployee, "earlyMorning")}</p>
        <h3>Early Morning:</h3>
```

```typescript
  console.log(20, initialRoutes);
  // Creates:

20 
[
  {
    "id": "clv15g134000n27sb5gz6ajay",
    "routeNiceName": "Chatham",
    "organizationID": "org_2fKIXFsK3Xmp0UGghHxafJHXyYX",
    "routeIDFromPostOffice": "626XX",
    "assocTrucks": "",
    "routeIDRandomGen": null,
    "dateRouteAcquired": "2024-04-15T16:08:30.593Z",
    "dateAddedToCB": "2024-04-15T16:08:30.591Z",
    "currentTruckForRoute": "0",
    "allocatedShifts": {
      "allocatedShifts": {
        "midDay": {
          "end": "1330",
          "start": "1030",
          "active": 0
        },
        "afternoon": {
          "end": "1830",
          "start": "1500",
          "active": 1
        },
        "midMorning": {
          "end": "0800",
          "start": "0500",
          "active": 1
        },
        "earlyMorning": {
          "end": "0500",
          "start": "0200",
          "active": 0
        }
      }
    },
    "img": ""
  },
  {
    "id": "clvgyuvap0003ty25ksaop8l3",
    "routeNiceName": "Pleasant Plains",
    "organizationID": "org_2fKIXFsK3Xmp0UGghHxafJHXyYX",
    "routeIDFromPostOffice": "626M5",
    "assocTrucks": "",
    "routeIDRandomGen": null,
    "dateRouteAcquired": "2024-04-26T17:48:24.433Z",
    "dateAddedToCB": "2024-04-26T17:48:24.432Z",
    "currentTruckForRoute": "0",
    "allocatedShifts": {},
    "img": ""
  }
]


```
