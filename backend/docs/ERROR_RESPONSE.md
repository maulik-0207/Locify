Errors should be responsed with 400 and with below structure.

```
res_data = {
    "errors" : {
        "fields" : {
            "field_name1" : "field_error1",
            "field_name2" : "field_error2",
        },

        "non_field" : "error",
    }
}
```