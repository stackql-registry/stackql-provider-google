--- 
title: photos_media
hide_title: false
hide_table_of_contents: false
keywords:
  - photos_media
  - places
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the photos_media resource in the google places service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>photos_media</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="photos_media" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.places.photos_media" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get_media"
    values={[
        { label: 'get_media', value: 'get_media' }
    ]}
>
<TabItem value="get_media">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>The resource name of a photo media in the format: `places/&#123;place_id&#125;/photos/&#123;photo_reference&#125;/media`.</td>
</tr>
<tr>
    <td><CopyableCode code="photoUri" /></td>
    <td><code>string</code></td>
    <td>A short-lived uri that can be used to render the photo.</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#get_media"><CopyableCode code="get_media" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-places_id"><code>places_id</code></a>, <a href="#parameter-photos_id"><code>photos_id</code></a></td>
    <td><a href="#parameter-max_height_px"><code>max_height_px</code></a>, <a href="#parameter-max_width_px"><code>max_width_px</code></a>, <a href="#parameter-skip_http_redirect"><code>skip_http_redirect</code></a></td>
    <td>Get a photo media with a photo reference string.</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-photos_id">
    <td><CopyableCode code="photos_id" /></td>
    <td><code>string</code></td>
    <td> (wire: photosId)</td>
</tr>
<tr id="parameter-places_id">
    <td><CopyableCode code="places_id" /></td>
    <td><code>string</code></td>
    <td> (wire: placesId)</td>
</tr>
<tr id="parameter-max_height_px">
    <td><CopyableCode code="max_height_px" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: maxHeightPx)</td>
</tr>
<tr id="parameter-max_width_px">
    <td><CopyableCode code="max_width_px" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: maxWidthPx)</td>
</tr>
<tr id="parameter-skip_http_redirect">
    <td><CopyableCode code="skip_http_redirect" /></td>
    <td><code>boolean</code></td>
    <td> (wire: skipHttpRedirect)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get_media"
    values={[
        { label: 'get_media', value: 'get_media' }
    ]}
>
<TabItem value="get_media">

Get a photo media with a photo reference string.

```sql
SELECT
name,
photoUri
FROM google.places.photos_media
WHERE places_id = '{{ places_id }}' -- required
AND photos_id = '{{ photos_id }}' -- required
AND max_height_px = '{{ max_height_px }}'
AND max_width_px = '{{ max_width_px }}'
AND skip_http_redirect = '{{ skip_http_redirect }}'
;
```
</TabItem>
</Tabs>
