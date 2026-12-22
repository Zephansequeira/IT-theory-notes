

| Component                                 | Representation                      |
| ----------------------------------------- | ----------------------------------- |
| `definition-box`                          | #definition                         |
| `standard-table pros_cons-table`          | #adv-dis                            |
| `standard table term-table`               | #applications<br>#methods<br>#terms |
| `simple table`                            | #simple<br>#list                    |
| `standard-table multiple_pros_cons-table` | #adv-dis-many                       |
| `two-grid-col`                            | #two-grid                           |
| `process-steps`                           | #process                            |
| `standard-table comparison-table`         | #comparison                         |
| `section`                                 | #new-section                        |
| `section heading (h2)`                    | #section-heading                    |
| `h3`                                      | #h3                                 |
| `picture-container`                       | #picture                            |
# Graphics Creation #section-heading
## Bitmap graphics #h3

#definition 
Resolution : how detailed an image is, the number of pixels it consists of and amount of data held by each pixel. 
#simple
- images are made up of **pixels**. 
- **pixels** are stored by computers as array's
- pixels hold data about image color and brightness.
- **Increasing Resolution of Image:**
	1. More Pixels in image
	2. More data stored per pixel
- Bitmap images can be **compressed** to reduce size 

## Vector graphics #h3

- digital images built from geometric shapes
- Used for CAD and 3D animations , illustration
- Can be **scaled** without losing data and image quality.

## Layers (only advantages #adv-dis)
- individual sheets that hold elements 
- are **transparent**
- can be **stacked** on top of each other.
- Individual layers can be changed without affecting others
- Layers can be grouped together or merged 
- Layers can be locked - prevent any edits.
- Layers can be hidden - contents not seen. 


## Transforming tools #h3
#methods
1. Scale
	- change the **viewed size** of the image
	- does not change pixels of image
	- can result in loss of quality (data)
2. Resize
	- changes image's **actual size** , by changing number of pixels
	- Affects quality , if pixels are lost 
3. Shear and skew 
	- shifts points of shape from a fixed anchor point. 
	- can be rotated horizontally or vertically
4. Reflect 
	- a **mirror image** is produced of the original 
	- Rotate 180 , horizontal or vertical 
	- All other properties are the same 
5. Rotate
- rotate the image in circular motion around a fixed point 


## Grouping or Merging tools  #h3
#methods
1. Group / Ungroup 
	- several layers or components are grouped together : can be moved , edited all together
2. Combine/Join
	- Multiple separate elements form 1 element
3. Add/Subtract 
	- 2 or more shapes being combined together
	- parts of shapes being removed
4. Intersect
- When parts of 2 shapes overlap with each other.
- Only the overlapped parts are seen

## Layout Tools #h3
#methods
- Rulers
	- Are on left and top of the image
- Grids
	- overlay of squares on the image
- Guidelines
	- Lines placed on image using rulers for easier placement of images / shapes.
- Snapping
	- easier and less time-consuming placement of elements
	- neater appearance
	- elements snap to the nearest grid point

#new-section
## Image File Formats  #h3


#applications
- Scalable Vector Graphics (SVG)
	- Uses a XML-based markup that is stored as text, can be edited
	*Advantages* 
	- Does not lose quality when scaled, zoom in : **Lossless scaling**
	- Used for webpages - faster rendering 
	- CSS can be used to change image properties
	- Open to all users and operating systems.
	*Disadvantages*
	- Does not support compression 
	- Less suitable for photography and complex colors
	- Slower rendering for heavy images
 - Windows Bitmap (BMP) 
	 - **Lossless** 
	 - Pixel color values stored in a grid of rows and columns
	 - faster decoding
	 - Not useful for web and apps 

- Joint Photographic Experts Group (JPEG)
	- Files can be compressed heavily
	- **Lossy Compression** - loss of data
	- Widely supported by browsers and software's 
	- Smaller File size, easy to transfer
	- Does not support **transparency**
	- Shorter download times

- Portable Network Graphics (PNG)
	- **Lossyless compression** , preserves image quality 
	- More color-depth and image quality 
	- Larger file size, can have longer download times
	- supports **transparency**

- Graphics Interchange Format (GIF)
	- Graphics displayed on the internet 
	- Supports 256 colors , less colors. 
	- Can store basic animations 
	- **Lossless compression** , faster to transfer

- Portable Document Format (PDF)
	- Documents are independent of hardware and software, can be opened in browser
	- Run across all operating systems
	- Holds text images , visuals links 





#new-section
## Lossy and Lossless compression #h3
#comparison

| Lossless Compression                   | Lossy Compression                            |
| -------------------------------------- | -------------------------------------------- |
| All Image data retained.               | Permanent loss of data, cannot be retrieved. |
| coding for redundant or repeating data | uses human perception                        |
| Usually PNG , GIF                      | Usually JPEG                                 |
| Used for images with repetitive data   | Used for complex images                      |
| No visual impact                       | Visual impact seen                           |
| No impact on **resolution**            | Loss in **resolution**                       |


## Vector drawing tools #h3
#applications
- Line's 
	- Open Path: 2 ends
	- Compound path : made of 2 or more paths combined
	- Closed path : has no ends (eg: circle)
- Freehand Drawing (Pen tool) : select a point and drag cursor across , a path is drawn by automatically placing **nodes**. 
- Bezier curves : by placing points in a sequence
- Shape tools 
- Straight Lines 

#new-section
## Nodes #H3
#definition
- are control points that change the direction , length and position of a path. 


#comparison

| Symmetrical nodes                                 | Asymmetrical nodes                           |
| ------------------------------------------------- | -------------------------------------------- |
| have handles that are always 180° to each other   | Permanent loss of data, cannot be retrieved. |
| rotating one handle rotates the other too equally |                                              |
| Handle lengths are same length                    | Not same length                              |
| Handles cannot be changed independantly           | Can be changed independantly                 |
#simple 
Cusp nodes
- handles can be rotated independently so they are not always 180°
- make extreme, sharp changes to a curve
#simple 
Smooth nodes
- handles that are on a straight line going into a curve
-  make gentle, smoother changes in the direction of the curve.

#new-section
## Bitmap Images #h3
#definition
can be converted to vector images that allow them to be edited. Pixels are converted to lines and shapes. 

### Converting Bitmap to Vector images #h3
#adv-dis

| Advantages                                                         | Disadvantages                                                |
| ------------------------------------------------------------------ | ------------------------------------------------------------ |
| file sizes are smaller for storing.                                | Vector images do not display complex imaging as bitmaps can. |
| Vector images can be scaled without losing quality                 | When converted to vector, images do not appear realistic     |
| Suitable for text-based images - text properties can be controlled | Require more computational power                             |
| Suitable for sharp edges and editable images                       |                                                              |


## Tools to remove parts of image #h3
#applications
- Masking tool 
	- changes the opacity of a layer 
	- Different colors can be used as the mask
- Lasso tool
	- free selection tool, used to mark out a area to edit by **freehand drawing**
	- Pointer at start point, place multiple points, stops when pointer is back at start point. 
- Magic wand tool
	- automatically highlights areas or objects with similar styling or colors. 


