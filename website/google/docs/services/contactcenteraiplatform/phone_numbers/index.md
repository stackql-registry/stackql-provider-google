--- 
title: phone_numbers
hide_title: false
hide_table_of_contents: false
keywords:
  - phone_numbers
  - contactcenteraiplatform
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the phone_numbers resource in the google contactcenteraiplatform service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>phone_numbers</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="phone_numbers" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.contactcenteraiplatform.phone_numbers" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' }
    ]}
>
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
    <td><CopyableCode code="assignmentState" /></td>
    <td><code>string</code></td>
    <td>Output only. Current assignment and lifecycle state. (ASSIGNMENT_STATE_UNSPECIFIED, ASSIGNMENT_STATE_UNASSIGNED, ASSIGNMENT_STATE_ASSIGNED, ASSIGNMENT_STATE_COOLING_OFF, ASSIGNMENT_STATE_PORTING_IN, ASSIGNMENT_STATE_RELEASED)</td>
</tr>
<tr>
    <td><CopyableCode code="carrier" /></td>
    <td><code>string</code></td>
    <td>Output only. Underlying carrier hosting the number. (CARRIER_UNSPECIFIED, CARRIER_TWILIO, CARRIER_VONAGE, CARRIER_TELNYX, CARRIER_GTP)</td>
</tr>
<tr>
    <td><CopyableCode code="complianceState" /></td>
    <td><code>string</code></td>
    <td>Output only. Regulatory compliance state. (COMPLIANCE_STATE_UNSPECIFIED, COMPLIANCE_STATE_VERIFIED, COMPLIANCE_STATE_LEGACY_VERIFIED, COMPLIANCE_STATE_PENDING, COMPLIANCE_STATE_REJECTED)</td>
</tr>
<tr>
    <td><CopyableCode code="countryCode" /></td>
    <td><code>string</code></td>
    <td>Output only. ISO 3166-1 alpha-2 country code (e.g., "US", "GB", "IT").</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the phone number was added to the tenant.</td>
</tr>
<tr>
    <td><CopyableCode code="numberType" /></td>
    <td><code>string</code></td>
    <td>Output only. Tariff and routing classification. (NUMBER_TYPE_UNSPECIFIED, NUMBER_TYPE_LOCAL, NUMBER_TYPE_TOLL_FREE, NUMBER_TYPE_MOBILE, NUMBER_TYPE_NATIONAL)</td>
</tr>
<tr>
    <td><CopyableCode code="phoneNumber" /></td>
    <td><code>string</code></td>
    <td>Output only. E.164 formatted phone number (e.g., "+16502530000").</td>
</tr>
<tr>
    <td><CopyableCode code="regulatoryBundleId" /></td>
    <td><code>string</code></td>
    <td>Output only. Reference ID for the country-specific regulatory bundle, or "LEGACY_VERIFIED".</td>
</tr>
<tr>
    <td><CopyableCode code="smsState" /></td>
    <td><code>string</code></td>
    <td>Output only. SMS capability state. (SMS_STATE_UNSPECIFIED, SMS_STATE_DISABLED, SMS_STATE_ENABLED, SMS_STATE_PENDING_REGISTRATION)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the phone number record was last modified.</td>
</tr>
<tr>
    <td><CopyableCode code="voiceEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether voice capabilities are enabled for this phone number.</td>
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
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-contact_centers_id"><code>contact_centers_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists phone numbers allocated to a single ContactCenter.</td>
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
<tr id="parameter-contact_centers_id">
    <td><CopyableCode code="contact_centers_id" /></td>
    <td><code>string</code></td>
    <td> (wire: contactCentersId)</td>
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
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="list">

Lists phone numbers allocated to a single ContactCenter.

```sql
SELECT
assignmentState,
carrier,
complianceState,
countryCode,
createTime,
numberType,
phoneNumber,
regulatoryBundleId,
smsState,
updateTime,
voiceEnabled
FROM google.contactcenteraiplatform.phone_numbers
WHERE locations_id = '{{ locations_id }}' -- required
AND contact_centers_id = '{{ contact_centers_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>
