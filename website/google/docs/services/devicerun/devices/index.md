--- 
title: devices
hide_title: false
hide_table_of_contents: false
keywords:
  - devices
  - devicerun
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the devices resource in the google devicerun service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>devices</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="devices" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.devicerun.devices" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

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
    <td>Identifier. Identifies the device resource. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/devices/&#123;device&#125;`. The &#123;device&#125; segment is an opaque, stable string. Clients must not parse it to derive or assume device-specific details.</td>
</tr>
<tr>
    <td><CopyableCode code="accessDeniedReasons" /></td>
    <td><code>array</code></td>
    <td>Output only. Reasons for access denial. This model is accessible/usable if this list is empty, otherwise the model is viewable only.</td>
</tr>
<tr>
    <td><CopyableCode code="androidDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. Contains Android-specific attributes (set when platform == ANDROID). (id: CatalogAndroidDeviceDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="availability" /></td>
    <td><code>object</code></td>
    <td>Output only. Reports the current fleet availability for this device configuration. (id: CatalogDeviceAvailability)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Output only. Provides a human-readable display name, e.g. "Pixel 5".</td>
</tr>
<tr>
    <td><CopyableCode code="formFactor" /></td>
    <td><code>string</code></td>
    <td>Output only. Specifies the form factor of the device. (FORM_FACTOR_UNSPECIFIED, PHONE, TABLET, WEARABLE, TV)</td>
</tr>
<tr>
    <td><CopyableCode code="hardwareType" /></td>
    <td><code>string</code></td>
    <td>Output only. Indicates whether the device is physical or virtual. (HARDWARE_TYPE_UNSPECIFIED, PHYSICAL, VIRTUAL)</td>
</tr>
<tr>
    <td><CopyableCode code="iosDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. Contains iOS-specific attributes (set when platform == IOS). (id: CatalogIosDeviceDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="labInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. The lab hosting this device. (id: CatalogLabInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Output only. Additional information. Informational only. May change over the lifecycle of a device.</td>
</tr>
<tr>
    <td><CopyableCode code="lifecycle" /></td>
    <td><code>object</code></td>
    <td>Output only. The device lifecycle (maturity stage and removal date). (id: CatalogLifecycle)</td>
</tr>
<tr>
    <td><CopyableCode code="manufacturer" /></td>
    <td><code>string</code></td>
    <td>Output only. Specifies the hardware manufacturer of the device.</td>
</tr>
<tr>
    <td><CopyableCode code="modelCode" /></td>
    <td><code>string</code></td>
    <td>Output only. Provides a human-readable model identifier for this device, independent of OS version. May be empty. Platform-dependent: * Android physical: hardware codename (android.os.Build.DEVICE), e.g. "shiba". * Android virtual: AVD model identifier, e.g. "MediumPhone.arm". * iOS: model identifier, e.g. "iphone14pro".</td>
</tr>
<tr>
    <td><CopyableCode code="osVersion" /></td>
    <td><code>string</code></td>
    <td>Output only. Specifies the OS version, e.g. "30" (Android API level) or "17.4" (iOS).</td>
</tr>
<tr>
    <td><CopyableCode code="platform" /></td>
    <td><code>string</code></td>
    <td>Output only. Specifies the platform of the device. (PLATFORM_UNSPECIFIED, ANDROID, IOS)</td>
</tr>
<tr>
    <td><CopyableCode code="primaryScreen" /></td>
    <td><code>object</code></td>
    <td>Output only. Measurements of the primary device screen. Informational only. Unset for devices without a screen (e.g. some wearables). (id: CatalogScreenMetrics)</td>
</tr>
<tr>
    <td><CopyableCode code="supportedProducts" /></td>
    <td><code>array</code></td>
    <td>Output only. Products/Services supported by this device.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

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
    <td>Identifier. Identifies the device resource. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/devices/&#123;device&#125;`. The &#123;device&#125; segment is an opaque, stable string. Clients must not parse it to derive or assume device-specific details.</td>
</tr>
<tr>
    <td><CopyableCode code="accessDeniedReasons" /></td>
    <td><code>array</code></td>
    <td>Output only. Reasons for access denial. This model is accessible/usable if this list is empty, otherwise the model is viewable only.</td>
</tr>
<tr>
    <td><CopyableCode code="androidDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. Contains Android-specific attributes (set when platform == ANDROID). (id: CatalogAndroidDeviceDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="availability" /></td>
    <td><code>object</code></td>
    <td>Output only. Reports the current fleet availability for this device configuration. (id: CatalogDeviceAvailability)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Output only. Provides a human-readable display name, e.g. "Pixel 5".</td>
</tr>
<tr>
    <td><CopyableCode code="formFactor" /></td>
    <td><code>string</code></td>
    <td>Output only. Specifies the form factor of the device. (FORM_FACTOR_UNSPECIFIED, PHONE, TABLET, WEARABLE, TV)</td>
</tr>
<tr>
    <td><CopyableCode code="hardwareType" /></td>
    <td><code>string</code></td>
    <td>Output only. Indicates whether the device is physical or virtual. (HARDWARE_TYPE_UNSPECIFIED, PHYSICAL, VIRTUAL)</td>
</tr>
<tr>
    <td><CopyableCode code="iosDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. Contains iOS-specific attributes (set when platform == IOS). (id: CatalogIosDeviceDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="labInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. The lab hosting this device. (id: CatalogLabInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Output only. Additional information. Informational only. May change over the lifecycle of a device.</td>
</tr>
<tr>
    <td><CopyableCode code="lifecycle" /></td>
    <td><code>object</code></td>
    <td>Output only. The device lifecycle (maturity stage and removal date). (id: CatalogLifecycle)</td>
</tr>
<tr>
    <td><CopyableCode code="manufacturer" /></td>
    <td><code>string</code></td>
    <td>Output only. Specifies the hardware manufacturer of the device.</td>
</tr>
<tr>
    <td><CopyableCode code="modelCode" /></td>
    <td><code>string</code></td>
    <td>Output only. Provides a human-readable model identifier for this device, independent of OS version. May be empty. Platform-dependent: * Android physical: hardware codename (android.os.Build.DEVICE), e.g. "shiba". * Android virtual: AVD model identifier, e.g. "MediumPhone.arm". * iOS: model identifier, e.g. "iphone14pro".</td>
</tr>
<tr>
    <td><CopyableCode code="osVersion" /></td>
    <td><code>string</code></td>
    <td>Output only. Specifies the OS version, e.g. "30" (Android API level) or "17.4" (iOS).</td>
</tr>
<tr>
    <td><CopyableCode code="platform" /></td>
    <td><code>string</code></td>
    <td>Output only. Specifies the platform of the device. (PLATFORM_UNSPECIFIED, ANDROID, IOS)</td>
</tr>
<tr>
    <td><CopyableCode code="primaryScreen" /></td>
    <td><code>object</code></td>
    <td>Output only. Measurements of the primary device screen. Informational only. Unset for devices without a screen (e.g. some wearables). (id: CatalogScreenMetrics)</td>
</tr>
<tr>
    <td><CopyableCode code="supportedProducts" /></td>
    <td><code>array</code></td>
    <td>Output only. Products/Services supported by this device.</td>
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
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-devices_id"><code>devices_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Returns information about a specific device.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all devices.</td>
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
<tr id="parameter-devices_id">
    <td><CopyableCode code="devices_id" /></td>
    <td><code>string</code></td>
    <td> (wire: devicesId)</td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-page_size">
    <td><CopyableCode code="page_size" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: pageSize)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Returns information about a specific device.

```sql
SELECT
name,
accessDeniedReasons,
androidDetails,
availability,
displayName,
formFactor,
hardwareType,
iosDetails,
labInfo,
labels,
lifecycle,
manufacturer,
modelCode,
osVersion,
platform,
primaryScreen,
supportedProducts
FROM google.devicerun.devices
WHERE locations_id = '{{ locations_id }}' -- required
AND devices_id = '{{ devices_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists all devices.

```sql
SELECT
name,
accessDeniedReasons,
androidDetails,
availability,
displayName,
formFactor,
hardwareType,
iosDetails,
labInfo,
labels,
lifecycle,
manufacturer,
modelCode,
osVersion,
platform,
primaryScreen,
supportedProducts
FROM google.devicerun.devices
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>
