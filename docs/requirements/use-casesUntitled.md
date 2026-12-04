# UC-002 — User Login

## Primary Actor

Candidate, Interviewer, Administrator

## Goal

Authenticate the user and provide access to authorized platform features.

## Trigger

The user clicks the Login button.

## Preconditions

- The user has a registered account.
    
- The user account is active.
    

## Main Success Flow

1. The user enters their email and password.
    
2. The system validates the input.
    
3. The system retrieves the user account.
    
4. The system verifies the password.
    
5. The system verifies the account status.
    
6. The system establishes an authenticated session.
    
7. The user is redirected to their role-specific dashboard.
    

## Alternative Flows

- User requests a password reset.
    
- User refreshes an expired access token using a valid refresh token.
    

## Failure Scenarios

- Invalid credentials.
    
- Disabled user account.
    
- Invalid input.
    
- Too many login attempts.
    
- Database unavailable.
    

## Postconditions

- The user has an authenticated session.
    
- The user can access permitted resources.
    
- The successful login event is recorded.
    

## Acceptance Criteria

**Given:** A registered user with an active account.

**When:** The user enters valid credentials.

**Then:** The system authenticates the user and grants role-based access.

![](data:image/svg+xml;charset=utf-8,%3Csvg%20font-family%3D%22-apple-system-body%2C%20ui-sans-serif%2C%20-apple-system%2C%20system-ui%2C%20%26quot%3BSegoe%20UI%26quot%3B%2C%20Helvetica%2C%20%26quot%3BApple%20Color%20Emoji%26quot%3B%2C%20Arial%2C%20sans-serif%2C%20%26quot%3BSegoe%20UI%20Emoji%26quot%3B%2C%20%26quot%3BSegoe%20UI%20Symbol%26quot%3B%22%20font-weight%3D%22400%22%20data-d-component%3D%22svg%22%20fill%3D%22currentColor%22%20style%3D%22color%3Argb\(237%2C%20237%2C%20237\)%22%20viewBox%3D%220%200%20360%20580%22%20width%3D%22100%25%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Crect%20x%3D%2299%22%20y%3D%228%22%20width%3D%22255%22%20height%3D%22562%22%20rx%3D%228%22%20stroke%3D%22currentColor%22%20stroke-opacity%3D%22.4%22%20stroke-dasharray%3D%225%204%22%20fill%3D%22none%22%2F%3E%3Ctext%20x%3D%22226%22%20y%3D%2232%22%20text-anchor%3D%22middle%22%20font-size%3D%2215%22%20font-weight%3D%22600%22%20fill%3D%22currentColor%22%3ECodeArena%20System%3C%2Ftext%3E%3Cg%20stroke%3D%22%235385cc%22%20stroke-width%3D%222%22%20fill%3D%22none%22%3E%3Ccircle%20cx%3D%2247%22%20cy%3D%2295%22%20r%3D%2210%22%2F%3E%3Cpath%20d%3D%22M47%20105%20v28%20M28%20117%20H66%20M47%20133%20l-15%2020%20M47%20133%20l15%2020%22%2F%3E%3C%2Fg%3E%3Ctext%20x%3D%2247%22%20y%3D%22169%22%20text-anchor%3D%22middle%22%20font-size%3D%2210.5%22%20font-weight%3D%22600%22%20fill%3D%22currentColor%22%3ECandidate%3C%2Ftext%3E%3Cg%20stroke%3D%22%2343866e%22%20stroke-width%3D%222%22%20fill%3D%22none%22%3E%3Ccircle%20cx%3D%2247%22%20cy%3D%22275%22%20r%3D%2210%22%2F%3E%3Cpath%20d%3D%22M47%20285%20v28%20M28%20297%20H66%20M47%20313%20l-15%2020%20M47%20313%20l15%2020%22%2F%3E%3C%2Fg%3E%3Ctext%20x%3D%2247%22%20y%3D%22349%22%20text-anchor%3D%22middle%22%20font-size%3D%2210.5%22%20font-weight%3D%22600%22%20fill%3D%22currentColor%22%3EInterviewer%3C%2Ftext%3E%3Cg%20stroke%3D%22%239873ce%22%20stroke-width%3D%222%22%20fill%3D%22none%22%3E%3Ccircle%20cx%3D%2247%22%20cy%3D%22455%22%20r%3D%2210%22%2F%3E%3Cpath%20d%3D%22M47%20465%20v28%20M28%20477%20H66%20M47%20493%20l-15%2020%20M47%20493%20l15%2020%22%2F%3E%3C%2Fg%3E%3Ctext%20x%3D%2247%22%20y%3D%22529%22%20text-anchor%3D%22middle%22%20font-size%3D%2210.5%22%20font-weight%3D%22600%22%20fill%3D%22currentColor%22%3EAdministrator%3C%2Ftext%3E%3Cpath%20d%3D%22M69%20117%20L121%2063%22%20stroke%3D%22%235385cc%22%20stroke-opacity%3D%22.6%22%20fill%3D%22none%22%2F%3E%3Cellipse%20cx%3D%22231%22%20cy%3D%2263%22%20rx%3D%22110%22%20ry%3D%2214%22%20fill%3D%22%235385cc%22%20fill-opacity%3D%22.12%22%20stroke%3D%22%235385cc%22%20stroke-opacity%3D%22.7%22%2F%3E%3Ctext%20x%3D%22231%22%20y%3D%2267%22%20text-anchor%3D%22middle%22%20font-size%3D%2211%22%20fill%3D%22currentColor%22%3ERegister%20%2F%20Login%3C%2Ftext%3E%3Cpath%20d%3D%22M69%20117%20L121%20100%22%20stroke%3D%22%235385cc%22%20stroke-opacity%3D%22.6%22%20fill%3D%22none%22%2F%3E%3Cellipse%20cx%3D%22231%22%20cy%3D%22100%22%20rx%3D%22110%22%20ry%3D%2214%22%20fill%3D%22%235385cc%22%20fill-opacity%3D%22.12%22%20stroke%3D%22%235385cc%22%20stroke-opacity%3D%22.7%22%2F%3E%3Ctext%20x%3D%22231%22%20y%3D%22104%22%20text-anchor%3D%22middle%22%20font-size%3D%2211%22%20fill%3D%22currentColor%22%3EJoin%20Assessment%3C%2Ftext%3E%3Cpath%20d%3D%22M69%20117%20L121%20137%22%20stroke%3D%22%235385cc%22%20stroke-opacity%3D%22.6%22%20fill%3D%22none%22%2F%3E%3Cellipse%20cx%3D%22231%22%20cy%3D%22137%22%20rx%3D%22110%22%20ry%3D%2214%22%20fill%3D%22%235385cc%22%20fill-opacity%3D%22.12%22%20stroke%3D%22%235385cc%22%20stroke-opacity%3D%22.7%22%2F%3E%3Ctext%20x%3D%22231%22%20y%3D%22141%22%20text-anchor%3D%22middle%22%20font-size%3D%2211%22%20fill%3D%22currentColor%22%3ERun%20Code%3C%2Ftext%3E%3Cpath%20d%3D%22M69%20117%20L121%20174%22%20stroke%3D%22%235385cc%22%20stroke-opacity%3D%22.6%22%20fill%3D%22none%22%2F%3E%3Cellipse%20cx%3D%22231%22%20cy%3D%22174%22%20rx%3D%22110%22%20ry%3D%2214%22%20fill%3D%22%235385cc%22%20fill-opacity%3D%22.12%22%20stroke%3D%22%235385cc%22%20stroke-opacity%3D%22.7%22%2F%3E%3Ctext%20x%3D%22231%22%20y%3D%22178%22%20text-anchor%3D%22middle%22%20font-size%3D%2211%22%20fill%3D%22currentColor%22%3ESubmit%20Solution%3C%2Ftext%3E%3Cpath%20d%3D%22M69%20117%20L121%20211%22%20stroke%3D%22%235385cc%22%20stroke-opacity%3D%22.6%22%20fill%3D%22none%22%2F%3E%3Cellipse%20cx%3D%22231%22%20cy%3D%22211%22%20rx%3D%22110%22%20ry%3D%2214%22%20fill%3D%22%235385cc%22%20fill-opacity%3D%22.12%22%20stroke%3D%22%235385cc%22%20stroke-opacity%3D%22.7%22%2F%3E%3Ctext%20x%3D%22231%22%20y%3D%22215%22%20text-anchor%3D%22middle%22%20font-size%3D%2211%22%20fill%3D%22currentColor%22%3EView%20Submission%20Results%3C%2Ftext%3E%3Cpath%20d%3D%22M69%20297%20L121%20248%22%20stroke%3D%22%2343866e%22%20stroke-opacity%3D%22.6%22%20fill%3D%22none%22%2F%3E%3Cellipse%20cx%3D%22231%22%20cy%3D%22248%22%20rx%3D%22110%22%20ry%3D%2214%22%20fill%3D%22%2343866e%22%20fill-opacity%3D%22.12%22%20stroke%3D%22%2343866e%22%20stroke-opacity%3D%22.7%22%2F%3E%3Ctext%20x%3D%22231%22%20y%3D%22252%22%20text-anchor%3D%22middle%22%20font-size%3D%2211%22%20fill%3D%22currentColor%22%3ECreate%20Assessment%3C%2Ftext%3E%3Cpath%20d%3D%22M69%20297%20L121%20285%22%20stroke%3D%22%2343866e%22%20stroke-opacity%3D%22.6%22%20fill%3D%22none%22%2F%3E%3Cellipse%20cx%3D%22231%22%20cy%3D%22285%22%20rx%3D%22110%22%20ry%3D%2214%22%20fill%3D%22%2343866e%22%20fill-opacity%3D%22.12%22%20stroke%3D%22%2343866e%22%20stroke-opacity%3D%22.7%22%2F%3E%3Ctext%20x%3D%22231%22%20y%3D%22289%22%20text-anchor%3D%22middle%22%20font-size%3D%2211%22%20fill%3D%22currentColor%22%3ECreate%20Interview%20Room%3C%2Ftext%3E%3Cpath%20d%3D%22M69%20297%20L121%20322%22%20stroke%3D%22%2343866e%22%20stroke-opacity%3D%22.6%22%20fill%3D%22none%22%2F%3E%3Cellipse%20cx%3D%22231%22%20cy%3D%22322%22%20rx%3D%22110%22%20ry%3D%2214%22%20fill%3D%22%2343866e%22%20fill-opacity%3D%22.12%22%20stroke%3D%22%2343866e%22%20stroke-opacity%3D%22.7%22%2F%3E%3Ctext%20x%3D%22231%22%20y%3D%22326%22%20text-anchor%3D%22middle%22%20font-size%3D%2211%22%20fill%3D%22currentColor%22%3ECollaborate%20on%20Code%3C%2Ftext%3E%3Cpath%20d%3D%22M69%20297%20L121%20359%22%20stroke%3D%22%2343866e%22%20stroke-opacity%3D%22.6%22%20fill%3D%22none%22%2F%3E%3Cellipse%20cx%3D%22231%22%20cy%3D%22359%22%20rx%3D%22110%22%20ry%3D%2214%22%20fill%3D%22%2343866e%22%20fill-opacity%3D%22.12%22%20stroke%3D%22%2343866e%22%20stroke-opacity%3D%22.7%22%2F%3E%3Ctext%20x%3D%22231%22%20y%3D%22363%22%20text-anchor%3D%22middle%22%20font-size%3D%2211%22%20fill%3D%22currentColor%22%3EEvaluate%20Candidates%3C%2Ftext%3E%3Cpath%20d%3D%22M69%20297%20L121%20396%22%20stroke%3D%22%2343866e%22%20stroke-opacity%3D%22.6%22%20fill%3D%22none%22%2F%3E%3Cellipse%20cx%3D%22231%22%20cy%3D%22396%22%20rx%3D%22110%22%20ry%3D%2214%22%20fill%3D%22%2343866e%22%20fill-opacity%3D%22.12%22%20stroke%3D%22%2343866e%22%20stroke-opacity%3D%22.7%22%2F%3E%3Ctext%20x%3D%22231%22%20y%3D%22400%22%20text-anchor%3D%22middle%22%20font-size%3D%2211%22%20fill%3D%22currentColor%22%3EUse%20AI%20Copilot%3C%2Ftext%3E%3Cpath%20d%3D%22M69%20477%20L121%20433%22%20stroke%3D%22%239873ce%22%20stroke-opacity%3D%22.6%22%20fill%3D%22none%22%2F%3E%3Cellipse%20cx%3D%22231%22%20cy%3D%22433%22%20rx%3D%22110%22%20ry%3D%2214%22%20fill%3D%22%239873ce%22%20fill-opacity%3D%22.12%22%20stroke%3D%22%239873ce%22%20stroke-opacity%3D%22.7%22%2F%3E%3Ctext%20x%3D%22231%22%20y%3D%22437%22%20text-anchor%3D%22middle%22%20font-size%3D%2211%22%20fill%3D%22currentColor%22%3EManage%20Users%20and%20Roles%3C%2Ftext%3E%3Cpath%20d%3D%22M69%20477%20L121%20470%22%20stroke%3D%22%239873ce%22%20stroke-opacity%3D%22.6%22%20fill%3D%22none%22%2F%3E%3Cellipse%20cx%3D%22231%22%20cy%3D%22470%22%20rx%3D%22110%22%20ry%3D%2214%22%20fill%3D%22%239873ce%22%20fill-opacity%3D%22.12%22%20stroke%3D%22%239873ce%22%20stroke-opacity%3D%22.7%22%2F%3E%3Ctext%20x%3D%22231%22%20y%3D%22474%22%20text-anchor%3D%22middle%22%20font-size%3D%2211%22%20fill%3D%22currentColor%22%3EManage%20Coding%20Problems%3C%2Ftext%3E%3Cpath%20d%3D%22M69%20477%20L121%20507%22%20stroke%3D%22%239873ce%22%20stroke-opacity%3D%22.6%22%20fill%3D%22none%22%2F%3E%3Cellipse%20cx%3D%22231%22%20cy%3D%22507%22%20rx%3D%22110%22%20ry%3D%2214%22%20fill%3D%22%239873ce%22%20fill-opacity%3D%22.12%22%20stroke%3D%22%239873ce%22%20stroke-opacity%3D%22.7%22%2F%3E%3Ctext%20x%3D%22231%22%20y%3D%22511%22%20text-anchor%3D%22middle%22%20font-size%3D%2211%22%20fill%3D%22currentColor%22%3EMonitor%20Execution%20Workers%3C%2Ftext%3E%3Cpath%20d%3D%22M69%20477%20L121%20544%22%20stroke%3D%22%239873ce%22%20stroke-opacity%3D%22.6%22%20fill%3D%22none%22%2F%3E%3Cellipse%20cx%3D%22231%22%20cy%3D%22544%22%20rx%3D%22110%22%20ry%3D%2214%22%20fill%3D%22%239873ce%22%20fill-opacity%3D%22.12%22%20stroke%3D%22%239873ce%22%20stroke-opacity%3D%22.7%22%2F%3E%3Ctext%20x%3D%22231%22%20y%3D%22548%22%20text-anchor%3D%22middle%22%20font-size%3D%2211%22%20fill%3D%22currentColor%22%3EReview%20Audit%20Logs%3C%2Ftext%3E%3Cpath%20d%3D%22M69%20297%20L121%2063%20M69%20477%20L121%2063%22%20stroke%3D%22currentColor%22%20stroke-opacity%3D%22.25%22%20stroke-dasharray%3D%224%203%22%20fill%3D%22none%22%2F%3E%3C%2Fsvg%3E)