"use client"

import { Box , useTheme } from '@mui/material';
import { ResponsiveLine } from '@nivo/line'



const Lines = (mo=false) => {
    const theme=useTheme()
const data=[
  {
    "id": "japan",
    "color": "hsl(171, 70%, 50%)",
    "data": [
      {
        "x": "plane",
        "y": 205
      },
      {
        "x": "helicopter",
        "y": 186
      },
      {
        "x": "boat",
        "y": 237
      },
      {
        "x": "train",
        "y": 178
      },
      {
        "x": "subway",
        "y": 144
      },
      {
        "x": "bus",
        "y": 80
      },
      {
        "x": "car",
        "y": 33
      },
      {
        "x": "moto",
        "y": 162
      },
      {
        "x": "bicycle",
        "y": 86
      },
      {
        "x": "horse",
        "y": 21
      },
      {
        "x": "skateboard",
        "y": 186
      },
      {
        "x": "others",
        "y": 170
      }
    ]
  },
  {
    "id": "france",
    "color": "hsl(348, 70%, 50%)",
    "data": [
      {
        "x": "plane",
        "y": 110
      },
      {
        "x": "helicopter",
        "y": 58
      },
      {
        "x": "boat",
        "y": 274
      },
      {
        "x": "train",
        "y": 143
      },
      {
        "x": "subway",
        "y": 270
      },
      {
        "x": "bus",
        "y": 180
      },
      {
        "x": "car",
        "y": 52
      },
      {
        "x": "moto",
        "y": 206
      },
      {
        "x": "bicycle",
        "y": 163
      },
      {
        "x": "horse",
        "y": 65
      },
      {
        "x": "skateboard",
        "y": 2
      },
      {
        "x": "others",
        "y": 219
      }
    ]
  },
  {
    "id": "us",
    "color": "hsl(178, 70%, 50%)",
    "data": [
      {
        "x": "plane",
        "y": 17
      },
      {
        "x": "helicopter",
        "y": 30
      },
      {
        "x": "boat",
        "y": 183
      },
      {
        "x": "train",
        "y": 59
      },
      {
        "x": "subway",
        "y": 248
      },
      {
        "x": "bus",
        "y": 131
      },
      {
        "x": "car",
        "y": 286
      },
      {
        "x": "moto",
        "y": 73
      },
      {
        "x": "bicycle",
        "y": 29
      },
      {
        "x": "horse",
        "y": 163
      },
      {
        "x": "skateboard",
        "y": 107
      },
      {
        "x": "others",
        "y": 72
      }
    ]
  },
  {
    "id": "germany",
    "color": "hsl(24, 70%, 50%)",
    "data": [
      {
        "x": "plane",
        "y": 156
      },
      {
        "x": "helicopter",
        "y": 199
      },
      {
        "x": "boat",
        "y": 289
      },
      {
        "x": "train",
        "y": 246
      },
      {
        "x": "subway",
        "y": 16
      },
      {
        "x": "bus",
        "y": 184
      },
      {
        "x": "car",
        "y": 198
      },
      {
        "x": "moto",
        "y": 132
      },
      {
        "x": "bicycle",
        "y": 69
      },
      {
        "x": "horse",
        "y": 179
      },
      {
        "x": "skateboard",
        "y": 96
      },
      {
        "x": "others",
        "y": 209
      }
    ]
  },
  {
    "id": "norway",
    "color": "hsl(244, 70%, 50%)",
    "data": [
      {
        "x": "plane",
        "y": 200
      },
      {
        "x": "helicopter",
        "y": 172
      },
      {
        "x": "boat",
        "y": 99
      },
      {
        "x": "train",
        "y": 218
      },
      {
        "x": "subway",
        "y": 23
      },
      {
        "x": "bus",
        "y": 84
      },
      {
        "x": "car",
        "y": 83
      },
      {
        "x": "moto",
        "y": 226
      },
      {
        "x": "bicycle",
        "y": 9
      },
      {
        "x": "horse",
        "y": 151
      },
      {
        "x": "skateboard",
        "y": 299
      },
      {
        "x": "others",
        "y": 57
      }
    ]
  }
]
  return (
    <Box sx={{height:mo?"280px":"75vh"}}>
    <ResponsiveLine
      data={data}
        curve="catmullRom"
      theme={
        {
          "text": {
              "fontSize": 11,
              "fill": theme.palette.text.primary,
              "outlineWidth": 0,
              "outlineColor": "transparent"
          },
          "axis": {
              "domain": {
                  "line": {
                      "stroke": "#0d47a1",
                      "strokeWidth": 1
                  }
              },
              "legend": {
                  "text": {
                      "fontSize": 12,
                      "fill": theme.palette.text.primary,
                      "outlineWidth": 0,
                      "outlineColor": "transparent"
                  }
              },
              "ticks": {
                  "line": {
                      "stroke": "#777777",
                      "strokeWidth": 1
                  },
                  "text": {
                      "fontSize": 11,
                      "fill": theme.palette.text.primary,
                      "outlineWidth": 0,
                      "outlineColor": "transparent"
                  }
              }
          },
          "grid": {
              "line": {
                      "stroke": "0",
                  "strokeWidth": 1
              }
          },
          "legends": {
              "title": {
                  "text": {
                      "fontSize": 11,
                      "fill": theme.palette.text.primary,
                      "outlineWidth": 0,
                      "outlineColor": "transparent"
                  }
              },
              "text": {
                  "fontSize": 11,
                  "fill": theme.palette.text.primary,
                  "outlineWidth": 0,
                  "outlineColor": "transparent"
              },
              "ticks": {
                  "line": {},
                  "text": {
                      "fontSize": 10,
                      "fill": theme.palette.text.primary,
                      "outlineWidth": 0,
                      "outlineColor": "transparent"
                  }
              }
          },
          "annotations": {
              "text": {
                  "fontSize": 13,
                  "fill": theme.palette.text.primary,
                  "outlineWidth": 2,
                  "outlineColor": "#ffffff",
                  "outlineOpacity": 1
              },
              "link": {
                  "stroke": "#000000",
                  "strokeWidth": 1,
                  "outlineWidth": 2,
                  "outlineColor": "#ffffff",
                  "outlineOpacity": 1
              },
              "outline": {
                  "stroke": "#000000",
                  "strokeWidth": 2,
                  "outlineWidth": 2,
                  "outlineColor": "#ffffff",
                  "outlineOpacity": 1
              },
              "symbol": {
                  "fill": "#000000",
                  "outlineWidth": 2,
                  "outlineColor": "#ffffff",
                  "outlineOpacity": 1
              }
          },
          "tooltip": {
              "wrapper": {},
              "container": {
                  "background": "#1e88e5",
                  "color": theme.palette.text.primary,
                  "fontSize": 12
              },
              "basic": {},
              "chip": {},
              "table": {},
              "tableCell": {},
              "tableCellValue": {}
          }
      }
      }
      margin={{ top: 50, right: 110, bottom: 50, left: 60 }}
      xScale={{ type: 'point' }}
      yScale={{
          type: 'linear',
          min: 'auto',
          max: 'auto',
          stacked: true,
          reverse: false
      }}
      yFormat=" >-.2f"
      axisTop={null}
      axisRight={null}
      axisBottom={{
          tickSize: 5,
          tickPadding: 5,
          tickRotation: 0,
          legend:mo?null:'transportation',
          legendOffset: 36,
          legendPosition: 'middle',
          truncateTickAt: 0
      }}
      axisLeft={{
          tickSize: 5,
          tickPadding: 5,
          tickRotation: 0,
          legend: mo?null: 'Count',
          legendOffset: -45,
          legendPosition: 'middle',
          truncateTickAt: 0
      }}
      pointSize={10}
      pointColor={{ theme: 'background' }}
      pointBorderWidth={2}
      pointBorderColor={{ from: 'serieColor' }}
      pointLabel="data.yFormatted"
      pointLabelYOffset={-12}
      enableTouchCrosshair={true}
      useMesh={true}
      legends={[
          {
              anchor: 'bottom-right',
              direction: 'column',
              justify: false,
              translateX: 100,
              translateY: 0,
              itemsSpacing: 0,
              itemDirection: 'left-to-right',
              itemWidth: 80,
              itemHeight: 20,
              itemOpacity: 0.75,
              symbolSize: 12,
              symbolShape: 'circle',
              symbolBorderColor: 'rgba(0, 0, 0, .5)',
              effects: [
                  {
                      on: 'hover',
                      style: {
                          itemBackground: 'rgba(0, 0, 0, .03)',
                          itemOpacity: 1
                      }
                  }
              ]
          }
      ]}
  />
      </Box>
   
  )
}

export default Lines
