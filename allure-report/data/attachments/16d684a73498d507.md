# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]: Login failed
  - heading "Login" [level=2] [ref=e5]
  - generic [ref=e6]:
    - textbox "Email" [ref=e7]: diana@test.com
    - textbox "Password" [ref=e8]: wrongpassword
    - button "Login" [active] [ref=e9] [cursor=pointer]
    - generic [ref=e10]:
      - text: Don't have an account?
      - link "Register" [ref=e11] [cursor=pointer]:
        - /url: /register
```