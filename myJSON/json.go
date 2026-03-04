package main

import (
  "encoding/json"
  "fmt" //include <iostream> sort of
//   "log"
  "os"
)


type Record struct {
  ID     int    `json:"id"`
  Name   string `json:"name"`
  Active bool   `json:"active"`
}

func ifError(err error){
      if err != nil{
        panic(err)
      }
}


func main() {
  data, err := os.ReadFile("data.json")
  ifError(err)

  // Unmarshal JSON into a Go struct
  var r Record
  err = json.Unmarshal(data, &r)
  ifError(err)

  fmt.Println(r.Name)

  // change a field
  r.Name = "Someone"

  output, err := json.MarshalIndent(r, "", "  ")
  ifError(err)

  // Write to a new JSON file
  err = os.WriteFile("data_out.json", output, 0644)
  ifError(err)

  fmt.Println("Updated JSON is written to data_out.json")
}


