"use client";
import { Box, useTheme } from '@mui/material'
import { DataBar } from 'd:/next_15/next-app/app/Data/DataBar'
import { ResponsiveBar } from '@nivo/bar'


const BarChart = ({isDashbord=false}) => {
    const theme=useTheme()
  return (
   <Box sx={{height:isDashbord? "400px": "75vh"}}>
       <ResponsiveBar
       data={DataBar}
       keys={[
           'Spain',
           'France',
           'Germany',
       ]}
       indexBy="year"
       margin={{ top: 50, right: 130, bottom: 50, left: 60 }}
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
                       "stroke": "#bbdefb",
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
       padding={0.3}
       valueScale={{ type: 'linear' }}
       indexScale={{ type: 'band', round: true }}
       colors={{ scheme: 'paired' }}
       defs={[
           {
               id: 'dots',
               type: 'patternDots',
               background: 'inherit',
               color: '#38bcb2',
               size: 4,
               padding: 1,
               stagger: true
           },
           {
               id: 'lines',
               type: 'patternLines',
               background: 'inherit',
               color: '#eed312',
               rotation: -45,
               lineWidth: 6,
               spacing: 10
           }
       ]}
       fill={[
           {
               match: {
                   id: 'fries'
               },
               id: 'dots'
           },
           {
               match: {
                   id: 'sandwich'
               },
               id: 'lines'
           }
       ]}
       borderColor={{
           from: 'color',
           modifiers: [
               [
                   'darker',
                   1.6
               ]
           ]
       }}
       axisTop={null}
       axisRight={null}
       axisBottom={{
           tickSize: 5,
           tickPadding: 5,
           tickRotation: 0,
           legend: 'Year',
           legendPosition: 'middle',
           legendOffset: 40,
           truncateTickAt: 0
       }}
       axisLeft={{
           tickSize: 5,
           tickPadding: 5,
           tickRotation: 0,
           legend: 'Salary/Month',
           legendPosition: 'middle',
           legendOffset: -55,
           truncateTickAt: 0
       }}
       labelSkipWidth={12}
       labelSkipHeight={12}
       labelTextColor={{
           from: 'color',
           modifiers: [
               [
                   'darker',
                   1.6
               ]
           ]
       }}
       legends={[
           {
               dataFrom: 'keys',
               anchor: 'bottom-right',
               direction: 'column',
               justify: false,
               translateX: 120,
               translateY: 0,
               itemsSpacing: 2,
               itemWidth: 100,
               itemHeight: 20,
               itemDirection: 'left-to-right',
               itemOpacity: 0.85,
               symbolSize: 20,
               effects: [
                   {
                       on: 'hover',
                       style: {
                           itemOpacity: 1
                       }
                   }
               ]
           }
       ]}
       role="application"
       ariaLabel="Nivo bar chart demo"
       barAriaLabel={e=>e.id+": "+e.formattedValue+" in country: "+e.indexValue}
   />
    </Box>
  )
}

export default BarChart
