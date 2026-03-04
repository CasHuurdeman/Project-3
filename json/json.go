package main

import (
  "encoding/json"
  "fmt"
  "os"
)


type Record struct {
  ID     int    `json:"id"`
  Name   string `json:"name"`
  Active bool   `json:"active"`
}

func main() {
  data, err := os.ReadFile("data.json")
  if err != nil {
    panic(err)
  }

  // Unmarshal JSON into a Go struct
  var r Record
  err = json.Unmarshal(data, &r)
  if err != nil {
    panic(err)
  }

  fmt.Println(r.Name)

  // change a field
  r.Name = "Someone else";

  output, err := json.MarshalIndent(r, "", "  ")
  if err != nil {
    panic(err)
  }

  // Write to a new JSON file
  err = os.WriteFile("data_out.json", output, 0644)
  if err != nil {
    panic(err)
  }

  fmt.Println("Updated JSON is written to data_out.json")
}


